# Gatheronix Frontend

A modern hotel search and booking application built with React and Vite. This application provides an intuitive interface for searching hotels with advanced filtering capabilities, displaying hotel listings with detailed information, and managing search results with pagination.

## 🚀 Features

- **Hotel Search**: Search hotels by city/location
- **Advanced Filtering**: 
  - Price range filters (₹0 - ₹2000, ₹2001 - ₹5000, etc.)
  - Custom budget input (Min/Max)
  - Star rating filters (1-5 stars)
  - Amenities filtering (Air conditioning, WiFi, Parking, etc.)
  - Free cancellation filter
- **Hotel Listings**: Display hotels with:
  - Hotel images
  - Ratings and reviews
  - Star ratings
  - Address and location
  - Amenities
  - Pricing with discount badges
- **Pagination**: Navigate through multiple pages of results
- **Responsive Design**: Modern UI built with Tailwind CSS
- **Real-time Search**: Dynamic filtering with instant results

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **Axios 1.13.2** - HTTP client for API requests
- **ESLint** - Code linting and quality

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)
- **Backend API** running on `http://localhost:3000`

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd GatheronixFrontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📁 Project Structure

```
GatheronixFrontend/
├── pages/
│   └── SearchResult.jsx          # Main search results page
├── src/
│   ├── api/
│   │   └── hotels.api.js         # API service for hotels
│   ├── components/
│   │   ├── Filters/
│   │   │   ├── Amenities.jsx     # Amenities filter component
│   │   │   ├── CityFilter.jsx    # City/location search filter
│   │   │   ├── FilterPanel.jsx   # Main filter panel container
│   │   │   ├── PriceFilter.jsx   # Price range filter
│   │   │   └── StarRating.jsx    # Star rating filter
│   │   ├── Hotels/
│   │   │   ├── HotelCard.jsx     # Individual hotel card component
│   │   │   └── HotelList.jsx     # Hotel list container
│   │   ├── NavBar.jsx            # Navigation bar component
│   │   └── Pagination/
│   │       └── Pagination.jsx    # Pagination component
│   ├── hooks/
│   │   └── useHotels.js          # Custom hook for hotel data management
│   ├── App.jsx                   # Root component
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles with Tailwind
├── public/                       # Static assets
├── tailwind.config.js            # Tailwind CSS configuration
├── vite.config.js                # Vite configuration
└── package.json                  # Project dependencies
```

## 🎯 Available Scripts

- **`npm run dev`** - Start development server with hot module replacement
- **`npm run build`** - Build the project for production
- **`npm run preview`** - Preview the production build locally
- **`npm run lint`** - Run ESLint to check code quality

## 🔌 API Configuration

The application expects a backend API running on `http://localhost:3000/api/hotels`.

### API Endpoint
```
GET http://localhost:3000/api/hotels
```

### Query Parameters
- `city` - Filter by city name
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `rating` - Filter by star rating
- `amenities` - Comma-separated list of amenities
- `page` - Page number for pagination
- `pageSize` - Number of items per page

### Expected Response Format
```json
{
  "data": [
    {
      "id": 1,
      "name": "Hotel Name",
      "rating": 4,
      "reviewRating": 4.1,
      "reviewCount": 3080,
      "price": 166.00,
      "currency": "$",
      "image": "https://...",
      "address": "Hotel Address",
      "amenities": ["wifi", "parking", ...],
      "provider": "tripjack"
    }
  ],
  "pagination": {
    "page": 1,
    "pagesize": 5,
    "totalHotels": 49,
    "totalPages": 10
  }
}
```

## 🎨 Component Overview

### SearchResult Page
Main page component that orchestrates the hotel search interface, including:
- Navigation bar
- Search bar with location, dates, and attendees
- Meeting requirements display
- Filter panel (left sidebar)
- Hotel listings (main content area)
- Pagination controls

### FilterPanel
Comprehensive filter sidebar with:
- Map view with "Explore on Map" button
- City/location search
- Price range checkboxes
- Custom budget input (Min/Max)
- Star rating filters
- Inclusions (Free cancellation)
- Amenities checkboxes

### HotelCard
Individual hotel card displaying:
- Hotel image (187px × 187px)
- Rating badge with review count
- Hotel name (16px)
- Star rating label
- Address with location pin
- Amenities with checkmarks
- Pricing section with discount badge
- "Select" button

## 🎨 Styling Guidelines

- **Filter Panel**: 
  - Width: 247px
  - Height: 1048px (with scroll)
  - Border radius: 10px
  - Border width: 0.8px
  - Text: 14px, letter-spacing: 0, font-weight: 400

- **Hotel Card**:
  - Width: 1038px
  - Height: 187px
  - Border radius: 10px
  - Border width: 0.8px
  - Hotel name: 16px
  - Details: 12px
  - Price: 20px

## 🚀 Development

### Adding New Filters
1. Create a new component in `src/components/Filters/`
2. Import and add it to `FilterPanel.jsx`
3. Update `useHotels.js` hook to handle the new filter
4. Update API call in `hotels.api.js` if needed

### Customizing Styles
- Global styles: Edit `src/index.css`
- Tailwind config: Edit `tailwind.config.js`
- Component styles: Use Tailwind utility classes

## 📝 Environment Variables

Currently, the API base URL is hardcoded. To make it configurable:

1. Create a `.env` file:
   ```
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

2. Update `src/api/hotels.api.js`:
   ```javascript
   const baseUrl = import.meta.env.VITE_API_BASE_URL + '/hotels';
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 👥 Authors

- Gatheronix Development Team

## 🙏 Acknowledgments

- Built with React and Vite
- Styled with Tailwind CSS
- Icons and UI patterns inspired by modern design systems

---

For more information or support, please contact the development team.
