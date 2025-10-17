# Travel Itinerary Generator

A modern React application that allows users to create personalized travel itineraries and download them as PDF documents.

## Features

- **Dynamic Form System**: Comprehensive form with validation for travel planning
- **PDF Generation**: Generate beautiful PDF itineraries using React PDF
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS
- **Personalized Recommendations**: Customized activities based on user interests
- **Modern UI/UX**: Clean, intuitive design with smooth animations

## Technologies Used

- React 18
- Tailwind CSS for styling
- @react-pdf/renderer for PDF generation
- React Hooks for state management
- Form validation and error handling

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd itinerary-generator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

1. **Fill out the form** with your travel details:
   - Destination
   - Travel dates
   - Number of travelers
   - Budget range
   - Interests and preferences
   - Accommodation and transportation preferences
   - Special requests

2. **Click "Get My Itinerary"** to generate your personalized travel plan

3. **Download the PDF** - Your itinerary will be automatically downloaded as a PDF document

## Form Fields

### Required Fields
- Destination
- Start Date
- End Date
- Number of Travelers
- Budget Range
- Interests (at least one)

### Optional Fields
- Preferred Accommodation
- Transportation
- Special Requests

## PDF Features

The generated PDF includes:
- Trip overview with dates and traveler count
- Daily itinerary with time slots and activities
- Budget information
- Interest-based recommendations
- Travel details (accommodation/transportation)
- Special requests section

## Project Structure

```
src/
├── components/
│   ├── ItineraryForm.js    # Main form component
│   └── ItineraryPDF.js     # PDF generation component
├── App.js                  # Main application component
├── App.css                 # Custom styles
└── index.css               # Tailwind CSS imports
```

## Customization

### Adding New Interest Options
Edit the `interestOptions` array in `ItineraryForm.js`:

```javascript
const interestOptions = [
  'Culture & History',
  'Nature & Outdoor',
  // Add your custom interests here
];
```

### Modifying PDF Layout
Update the styles and layout in `ItineraryPDF.js` to customize the PDF appearance.

### Styling Changes
Modify `App.css` or use Tailwind utility classes for styling changes.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary and confidential. Do not share, post, or publish this project publicly.

## Contact

For questions or support, please contact the development team.