// Demo data for testing the itinerary generator
export const demoData = {
  destination: 'Singapore',
  startDate: '2024-11-27',
  endDate: '2024-11-30',
  travelers: '2',
  budget: 'mid-range',
  interests: ['Culture & History', 'Food & Dining', 'Nature & Outdoor', 'Shopping'],
  accommodation: 'Hotel',
  transportation: 'Flight',
  specialRequests: 'Looking for authentic local food experiences and cultural sites. Also interested in visiting Gardens by the Bay and Marina Bay Sands.'
};

export const sampleItineraries = {
  'Singapore': {
    destination: 'Singapore',
    startDate: '2024-11-27',
    endDate: '2024-11-30',
    travelers: '2',
    budget: 'mid-range',
    interests: ['Culture & History', 'Food & Dining', 'Nature & Outdoor', 'Shopping'],
    accommodation: 'Hotel',
    transportation: 'Flight',
    specialRequests: 'Looking for authentic local food experiences and cultural sites. Also interested in visiting Gardens by the Bay and Marina Bay Sands.'
  },
  'Paris, France': {
    destination: 'Paris, France',
    startDate: '2024-03-15',
    endDate: '2024-03-20',
    travelers: '2',
    budget: 'luxury',
    interests: ['Culture & History', 'Art & Museums', 'Food & Dining'],
    accommodation: 'Hotel',
    transportation: 'Flight',
    specialRequests: 'Romantic dinner reservations and skip-the-line museum tickets'
  },
  'New York, USA': {
    destination: 'New York, USA',
    startDate: '2024-05-10',
    endDate: '2024-05-15',
    travelers: '4',
    budget: 'mid-range',
    interests: ['Shopping', 'Food & Dining', 'Nightlife', 'Adventure'],
    accommodation: 'Airbnb',
    transportation: 'Flight',
    specialRequests: 'Broadway show tickets and rooftop bar recommendations'
  },
  'Bali, Indonesia': {
    destination: 'Bali, Indonesia',
    startDate: '2024-06-01',
    endDate: '2024-06-10',
    travelers: '2',
    budget: 'budget',
    interests: ['Nature & Outdoor', 'Relaxation', 'Adventure', 'Beaches'],
    accommodation: 'Resort',
    transportation: 'Flight',
    specialRequests: 'Yoga classes and temple visits, vegetarian food options'
  }
};

// Function to load demo data into the form
export const loadDemoData = (setFormData) => {
  setFormData(demoData);
};

// Function to load sample itinerary
export const loadSampleItinerary = (destination, setFormData) => {
  if (sampleItineraries[destination]) {
    setFormData(sampleItineraries[destination]);
  }
};

