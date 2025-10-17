import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    padding: 30,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#3b82f6',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 15,
  },
  tripInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  infoItem: {
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 5,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 15,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  dayContainer: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 10,
  },
  activity: {
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  time: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3b82f6',
    width: 60,
    marginRight: 10,
  },
  activityText: {
    fontSize: 12,
    color: '#374151',
    flex: 1,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  interestTag: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 10,
    marginRight: 6,
    marginBottom: 6,
  },
  footer: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    textAlign: 'center',
  },
  footerText: {
    fontSize: 10,
    color: '#64748b',
  },
  budgetInfo: {
    backgroundColor: '#f0f9ff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  budgetTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
  },
  budgetText: {
    fontSize: 12,
    color: '#374151',
  },
  specialRequests: {
    backgroundColor: '#fef3c7',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  specialRequestsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#d97706',
    marginBottom: 8,
  },
  specialRequestsText: {
    fontSize: 12,
    color: '#374151',
  },
});

// Sample itinerary data generator
const generateItinerary = (data) => {
  const startDate = new Date(data.startDate);
  const endDate = new Date(data.endDate);
  const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
  
  const activities = {
    'Culture & History': [
      'Visit local museums and historical sites',
      'Take a guided walking tour of the old town',
      'Explore ancient architecture and monuments',
      'Attend cultural performances and shows'
    ],
    'Nature & Outdoor': [
      'Hike through scenic trails and parks',
      'Visit botanical gardens and nature reserves',
      'Take a boat tour or river cruise',
      'Enjoy outdoor activities and sports'
    ],
    'Food & Dining': [
      'Try local cuisine at authentic restaurants',
      'Take a food tour of the city',
      'Visit local markets and food stalls',
      'Attend cooking classes or wine tastings'
    ],
    'Shopping': [
      'Explore local markets and shopping districts',
      'Visit boutique stores and local artisans',
      'Shop for souvenirs and local products',
      'Browse through antique shops and galleries'
    ],
    'Adventure': [
      'Try adventure sports and activities',
      'Go on exciting excursions and tours',
      'Explore off-the-beaten-path locations',
      'Participate in thrilling experiences'
    ],
    'Relaxation': [
      'Visit spas and wellness centers',
      'Enjoy peaceful walks in gardens',
      'Relax at beaches or lakes',
      'Take leisurely strolls through the city'
    ]
  };

  const itinerary = [];
  
  for (let i = 0; i < days; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    const dayNumber = i + 1;
    
    const dayActivities = [];
    const selectedInterests = data.interests || [];
    
    // Generate activities based on interests
    selectedInterests.forEach(interest => {
      if (activities[interest]) {
        const randomActivity = activities[interest][Math.floor(Math.random() * activities[interest].length)];
        dayActivities.push(randomActivity);
      }
    });
    
    // Add some default activities if no interests selected
    if (dayActivities.length === 0) {
      dayActivities.push(
        'Explore the city center and main attractions',
        'Visit local landmarks and monuments',
        'Enjoy local cuisine and dining experiences'
      );
    }
    
    // Add time slots
    const timeSlots = ['09:00', '12:00', '15:00', '18:00'];
    const activitiesWithTime = dayActivities.slice(0, 4).map((activity, index) => ({
      time: timeSlots[index] || 'Evening',
      activity: activity
    }));
    
    itinerary.push({
      day: dayNumber,
      date: currentDate.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      activities: activitiesWithTime
    });
  }
  
  return itinerary;
};

const ItineraryPDF = ({ data }) => {
  const itinerary = generateItinerary(data);
  
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Travel Itinerary</Text>
          <Text style={styles.subtitle}>{data.destination}</Text>
          
          <View style={styles.tripInfo}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Start Date</Text>
              <Text style={styles.infoValue}>
                {new Date(data.startDate).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>End Date</Text>
              <Text style={styles.infoValue}>
                {new Date(data.endDate).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Travelers</Text>
              <Text style={styles.infoValue}>{data.travelers}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Duration</Text>
              <Text style={styles.infoValue}>
                {itinerary.length} {itinerary.length === 1 ? 'Day' : 'Days'}
              </Text>
            </View>
          </View>
        </View>

        {/* Budget Information */}
        {data.budget && (
          <View style={styles.budgetInfo}>
            <Text style={styles.budgetTitle}>Budget Range</Text>
            <Text style={styles.budgetText}>
              {data.budget === 'budget' && 'Budget ($0-50/day) - Focus on free activities and budget accommodations'}
              {data.budget === 'mid-range' && 'Mid-range ($50-150/day) - Mix of budget and mid-range options'}
              {data.budget === 'luxury' && 'Luxury ($150+/day) - Premium experiences and accommodations'}
            </Text>
          </View>
        )}

        {/* Interests */}
        {data.interests && data.interests.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Interests</Text>
            <View style={styles.interestsContainer}>
              {data.interests.map((interest, index) => (
                <Text key={index} style={styles.interestTag}>{interest}</Text>
              ))}
            </View>
          </View>
        )}

        {/* Daily Itinerary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Itinerary</Text>
          {itinerary.map((day, index) => (
            <View key={index} style={styles.dayContainer}>
              <Text style={styles.dayTitle}>Day {day.day} - {day.date}</Text>
              {day.activities.map((item, activityIndex) => (
                <View key={activityIndex} style={styles.activity}>
                  <Text style={styles.time}>{item.time}</Text>
                  <Text style={styles.activityText}>{item.activity}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        {/* Accommodation & Transportation */}
        {(data.accommodation || data.transportation) && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Travel Details</Text>
            {data.accommodation && (
              <Text style={styles.budgetText}>
                <Text style={styles.budgetTitle}>Accommodation: </Text>
                {data.accommodation}
              </Text>
            )}
            {data.transportation && (
              <Text style={styles.budgetText}>
                <Text style={styles.budgetTitle}>Transportation: </Text>
                {data.transportation}
              </Text>
            )}
          </View>
        )}

        {/* Special Requests */}
        {data.specialRequests && (
          <View style={styles.specialRequests}>
            <Text style={styles.specialRequestsTitle}>Special Requests</Text>
            <Text style={styles.specialRequestsText}>{data.specialRequests}</Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Generated on {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })} | Happy Travels! ✈️
          </Text>
        </View>
      </Page>
    </Document>
  );
};

export default ItineraryPDF;

