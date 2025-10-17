// Test script to verify PDF generation
import { pdf } from '@react-pdf/renderer';
import ItineraryPDF from './components/ItineraryPDF';

const testData = {
  destination: 'Paris, France',
  startDate: '2024-03-15',
  endDate: '2024-03-20',
  travelers: '2',
  budget: 'mid-range',
  interests: ['Culture & History', 'Food & Dining', 'Art & Museums'],
  accommodation: 'Hotel',
  transportation: 'Flight',
  specialRequests: 'Vegetarian restaurants and wheelchair accessible attractions'
};

export const testPDFGeneration = async () => {
  try {
    console.log('Testing PDF generation...');
    const blob = await pdf(<ItineraryPDF data={testData} />).toBlob();
    console.log('PDF generated successfully!', blob);
    return blob;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

// Run test if this file is executed directly
if (typeof window !== 'undefined') {
  window.testPDFGeneration = testPDFGeneration;
}

