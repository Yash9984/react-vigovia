import React from 'react';

const ItineraryDisplay = ({ data }) => {
  // Calculate trip duration
  const startDate = new Date(data.startDate);
  const endDate = new Date(data.endDate);
  const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
  const nights = days - 1;

  // Generate itinerary data
  const generateItinerary = () => {
    const itinerary = [];
    
    for (let i = 0; i < days; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);
      const dayNumber = i + 1;
      
      let dayActivities = {
        morning: [],
        afternoon: [],
        evening: []
      };

      // Generate activities based on day and interests
      if (dayNumber === 1) {
        // Arrival day
        dayActivities.morning = [
          "Arrive In Singapore. Transfer From Airport To Hotel."
        ];
        dayActivities.afternoon = [
          "Check Into Your Hotel.",
          "Visit Marina Bay Sands Sky Park (2-3 Hours).",
          "Optional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge."
        ];
        dayActivities.evening = [
          "Explore Gardens By The Bay, Including Supertrees (3-4 Hours)"
        ];
      } else if (dayNumber === 2) {
        dayActivities.morning = [
          "Visit Sentosa Island - Universal Studios Singapore (4-5 Hours)"
        ];
        dayActivities.afternoon = [
          "Explore S.E.A. Aquarium or Adventure Cove Waterpark",
          "Lunch at Beach Club or Resort"
        ];
        dayActivities.evening = [
          "Wings of Time Show or Beach Club Experience"
        ];
      } else if (dayNumber === 3) {
        dayActivities.morning = [
          "Visit Chinatown and Buddha Tooth Relic Temple"
        ];
        dayActivities.afternoon = [
          "Explore Little India and Kampong Glam",
          "Shopping at Orchard Road"
        ];
        dayActivities.evening = [
          "Singapore Flyer and Night Safari"
        ];
      } else if (dayNumber === 4) {
        dayActivities.morning = [
          "Visit Singapore Zoo or Jurong Bird Park"
        ];
        dayActivities.afternoon = [
          "Last-minute shopping at Marina Bay Sands",
          "Check out from hotel"
        ];
        dayActivities.evening = [
          "Transfer to Airport for Departure"
        ];
      }

      itinerary.push({
        day: dayNumber,
        date: currentDate.toLocaleDateString('en-US', { 
          day: 'numeric',
          month: 'long'
        }),
        activities: dayActivities,
        theme: dayNumber === 1 ? "Arrival In Singapore & City Exploration" : 
               dayNumber === 2 ? "Sentosa Island Adventure" :
               dayNumber === 3 ? "Cultural & Shopping Experience" :
               "Final Day & Departure"
      });
    }
    
    return itinerary;
  };

  const itinerary = generateItinerary();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700">
      {/* Header Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700"></div>
        <div className="relative z-10 px-6 py-12 text-center text-white">
          <h1 className="text-2xl font-bold mb-2">Hi, Rahul!</h1>
          <h2 className="text-4xl font-bold mb-4">{data.destination} Itinerary</h2>
          <p className="text-xl mb-8">{days} Days {nights} Nights</p>
          
          {/* Icons Section */}
          <div className="flex justify-center space-x-8 mb-8">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <span className="text-2xl">✈️</span>
              </div>
              <span className="text-sm">Flight</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <span className="text-2xl">🏨</span>
              </div>
              <span className="text-sm">Hotel</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <span className="text-2xl">🔄</span>
              </div>
              <span className="text-sm">Activities</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <span className="text-2xl">🚗</span>
              </div>
              <span className="text-sm">Transport</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <span className="text-2xl">📋</span>
              </div>
              <span className="text-sm">Documents</span>
            </div>
          </div>
        </div>
      </div>

      {/* Itinerary Content */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {itinerary.map((day, dayIndex) => (
            <div key={dayIndex} className="mb-12 bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Day Header */}
              <div className="bg-gray-900 text-white p-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold text-xl">Day {day.day}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{day.date}</h3>
                    <p className="text-gray-300">{day.theme}</p>
                  </div>
                </div>
              </div>

              {/* Day Content */}
              <div className="p-8">
                {/* Image Placeholder */}
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-white text-4xl">🏝️</span>
                </div>

                {/* Timeline */}
                <div className="space-y-8">
                  {/* Morning */}
                  <div className="flex">
                    <div className="flex flex-col items-center mr-6">
                      <div className="w-4 h-4 bg-purple-600 rounded-full mb-2"></div>
                      <div className="w-1 h-16 bg-blue-400"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-800 mb-3">Morning</h4>
                      <ul className="space-y-2">
                        {day.activities.morning.map((activity, index) => (
                          <li key={index} className="text-gray-600 flex items-start">
                            <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Afternoon */}
                  <div className="flex">
                    <div className="flex flex-col items-center mr-6">
                      <div className="w-1 h-16 bg-blue-400 mb-2"></div>
                      <div className="w-4 h-4 bg-purple-600 rounded-full mb-2"></div>
                      <div className="w-1 h-16 bg-blue-400"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-800 mb-3">Afternoon</h4>
                      <ul className="space-y-2">
                        {day.activities.afternoon.map((activity, index) => (
                          <li key={index} className="text-gray-600 flex items-start">
                            <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Evening */}
                  <div className="flex">
                    <div className="flex flex-col items-center mr-6">
                      <div className="w-1 h-16 bg-blue-400 mb-2"></div>
                      <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-800 mb-3">Evening</h4>
                      <ul className="space-y-2">
                        {day.activities.evening.map((activity, index) => (
                          <li key={index} className="text-gray-600 flex items-start">
                            <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Trip Summary */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mt-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Trip Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Destination</h4>
                <p className="text-gray-600">{data.destination}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Duration</h4>
                <p className="text-gray-600">{days} Days {nights} Nights</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Travelers</h4>
                <p className="text-gray-600">{data.travelers} {data.travelers === '1' ? 'Traveler' : 'Travelers'}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Budget</h4>
                <p className="text-gray-600 capitalize">{data.budget?.replace('-', ' ')}</p>
              </div>
            </div>
            
            {data.interests && data.interests.length > 0 && (
              <div className="mt-6">
                <h4 className="font-semibold text-gray-700 mb-3">Your Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {data.interests.map((interest, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryDisplay;

