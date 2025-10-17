import React, { useState } from 'react';
import './App.css';
import ItineraryForm from './components/ItineraryForm';
import ItineraryPDF from './components/ItineraryPDF';
import ItineraryDisplay from './components/ItineraryDisplay';
import { pdf } from '@react-pdf/renderer';

function App() {
  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    travelers: '',
    budget: '',
    interests: [],
    accommodation: '',
    transportation: '',
    specialRequests: ''
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [showItinerary, setShowItinerary] = useState(false);

  const handleFormSubmit = async (data) => {
    setFormData(data);
    setShowItinerary(true);
  };

  const handleGeneratePDF = async () => {
    setIsGenerating(true);
    
    try {
      const blob = await pdf(<ItineraryPDF data={formData} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `itinerary-${formData.destination}-${formData.startDate}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBackToForm = () => {
    setShowItinerary(false);
  };

  // Show itinerary display if form has been submitted
  if (showItinerary) {
    return (
      <div>
        {/* Header with back button and PDF download */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <button
                onClick={handleBackToForm}
                className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
              >
                <span className="mr-2">←</span>
                Back to Form
              </button>
              <button
                onClick={handleGeneratePDF}
                disabled={isGenerating}
                className={`px-6 py-2 rounded-lg font-semibold text-white transition-all duration-200 ${
                  isGenerating
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
                }`}
              >
                {isGenerating ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating PDF...
                  </div>
                ) : (
                  'Download PDF'
                )}
              </button>
            </div>
          </div>
        </div>
        
        <ItineraryDisplay data={formData} />
      </div>
    );
  }

  // Show form by default
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 fade-in-up">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-6">
              <span className="text-3xl">✈️</span>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">
              Create Your Perfect Itinerary
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Plan your dream trip with our intelligent itinerary generator. 
              Get personalized recommendations and download your complete travel plan as a beautiful PDF.
            </p>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden card-hover">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Form Section */}
              <div className="p-8 lg:p-12">
                <ItineraryForm 
                  onSubmit={handleFormSubmit}
                  isGenerating={isGenerating}
                />
              </div>

              {/* Preview Section */}
              <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 lg:p-12 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10 h-full flex flex-col justify-center">
                  <h2 className="text-3xl font-bold mb-8 text-center">Your Itinerary Preview</h2>
                  <div className="space-y-6">
                    <div className="bg-white/15 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <h3 className="font-semibold text-lg mb-3 flex items-center">
                        <span className="mr-2">📍</span>Destination
                      </h3>
                      <p className="text-blue-100 text-lg">
                        {formData.destination || 'Enter your destination'}
                      </p>
                    </div>
                    <div className="bg-white/15 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <h3 className="font-semibold text-lg mb-3 flex items-center">
                        <span className="mr-2">📅</span>Travel Dates
                      </h3>
                      <p className="text-blue-100 text-lg">
                        {formData.startDate && formData.endDate 
                          ? `${new Date(formData.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${new Date(formData.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
                          : 'Select your travel dates'
                        }
                      </p>
                    </div>
                    <div className="bg-white/15 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <h3 className="font-semibold text-lg mb-3 flex items-center">
                        <span className="mr-2">👥</span>Travelers
                      </h3>
                      <p className="text-blue-100 text-lg">{formData.travelers || 'Number of travelers'}</p>
                    </div>
                    {formData.budget && (
                      <div className="bg-white/15 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                        <h3 className="font-semibold text-lg mb-3 flex items-center">
                          <span className="mr-2">💰</span>Budget
                        </h3>
                        <p className="text-blue-100 text-lg capitalize">{formData.budget.replace('-', ' ')}</p>
                      </div>
                    )}
                  </div>
                  <div className="mt-8">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-8 text-center border border-white/30">
                      <div className="text-8xl mb-6">🗺️</div>
                      <p className="text-xl font-medium mb-2">
                        {formData.destination ? 'Ready to generate your itinerary!' : 'Fill out the form to see your personalized itinerary preview'}
                      </p>
                      <p className="text-blue-100">
                        {formData.destination ? 'Click "Get My Itinerary" to create your PDF' : 'Your personalized travel plan awaits'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-20 grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-blue-100 to-blue-200 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Personalized</h3>
              <p className="text-gray-600 leading-relaxed">Get recommendations tailored to your interests and preferences with our intelligent matching system</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-green-100 to-green-200 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📱</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Mobile Ready</h3>
              <p className="text-gray-600 leading-relaxed">Access your itinerary anywhere with our fully responsive, mobile-friendly design</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-purple-100 to-purple-200 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📄</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">PDF Export</h3>
              <p className="text-gray-600 leading-relaxed">Download your complete itinerary as a beautifully formatted PDF document</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;