# Interactive Public Data Dashboard

A comprehensive React.js dashboard displaying country data with advanced features including charts, filtering, role-based access, and more.

## 🚀 Features

### Core Features
- **📊 Interactive Charts**
  - Bar chart showing top 10 countries by population
  - Pie chart showing distribution of countries by region
  - Built with Recharts library

- **🔍 Advanced Filtering**
  - Filter by region (dropdown)
  - Filter by language (multi-select chips)
  - Search by country name
  - All filters work together seamlessly

- **📋 Data Table**
  - Displays country name, capital, region, population, and flag
  - Client-side pagination (10 rows per page)
  - Sortable columns (name and population)
  - Click rows for detailed information

- **👥 Role-Based Access Control**
  - **Viewer Role**: Can view dashboard and table
  - **Admin Role**: Additional access to favourites functionality
  - Easy role switching in the header

- **⭐ Favourites System** (Admin only)
  - Mark countries as favourites
  - Separate Favourites tab
  - Persistent storage using localStorage

### Bonus Features
- **🌙 Dark/Light Mode Toggle**
  - System-wide theme switching
  - Persistent preference

- **📱 Country Detail Modal**
  - Click any row to see detailed country information
  - Comprehensive data including languages, continents, borders, etc.

## 🛠️ Tech Stack

- **Frontend**: React 19.2.4 with TypeScript
- **UI Library**: Material-UI (MUI) v5
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **API**: REST Countries (https://restcountries.com/v3.1/all)

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── PopulationChart.tsx      # Bar chart for population data
│   ├── RegionChart.tsx          # Pie chart for regional distribution
│   ├── Filters.tsx              # Filter components (region, language, search)
│   ├── CountryTable.tsx         # Data table with pagination and sorting
│   └── CountryDetailModal.tsx   # Modal for detailed country information
├── services/
│   └── api.ts                   # API service for fetching country data
├── types/
│   └── country.ts               # TypeScript type definitions
├── App.tsx                      # Main application component
└── main.jsx                     # Application entry point
```

## 🎯 Usage

### Navigation
- **Dashboard Tab**: View charts and apply filters
- **Countries Table Tab**: Browse all countries with sorting and pagination
- **Favourites Tab** (Admin only): View marked favourite countries

### Filtering
1. **Region Filter**: Select a region from the dropdown to filter countries
2. **Language Filter**: Click language chips to select/deselect languages
3. **Search**: Type in the search box to filter by country name
4. **Combined Filtering**: All filters work together - you can apply multiple filters simultaneously

### Table Features
- **Sorting**: Click column headers (Country Name, Population) to sort
- **Pagination**: Use controls at the bottom to navigate through pages
- **Row Click**: Click any row to view detailed country information
- **Favourites** (Admin only): Click the heart icon to mark/unmark favourites

### Role Switching
- Use the role dropdown in the header to switch between Viewer and Admin roles
- Admin role provides access to favourites functionality

### Theme Switching
- Use the dark/light mode toggle in the header to switch themes
- Theme preference is automatically saved

## 🔧 API Integration

The application uses the free REST Countries API:
- **Endpoint**: `https://restcountries.com/v3.1/all`
- **Authentication**: None required
- **Data Format**: JSON array of country objects
- **Rate Limiting**: None (free tier)

## 📊 Data Structure

Each country object contains:
```typescript
interface Country {
  name: {
    common: string;
    official: string;
  };
  capital: string[];
  region: string;
  subregion: string;
  population: number;
  flags: {
    png: string;
    svg: string;
    alt: string;
  };
  languages: {
    [key: string]: string;
  };
  area?: number;
  borders?: string[];
  cca2: string;
  cca3: string;
  independent: boolean;
  unMember: boolean;
  landlocked?: boolean;
  continents: string[];
}
```

## 🎨 Design Principles

- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Material Design**: Follows Material-UI design guidelines
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
- **Performance**: Efficient filtering, pagination, and data handling
- **User Experience**: Intuitive interface with smooth interactions

## 🔍 Key Implementation Details

### Filtering Logic
- Region filter: Exact match on country.region
- Language filter: Checks if any selected language exists in country.languages
- Search filter: Case-insensitive partial match on country name
- Combined filtering: Applied sequentially for optimal performance

### Data Processing
- Population chart: Sorts by population and takes top 10
- Region chart: Groups by region and counts countries
- Sorting: Implemented with useMemo for performance
- Pagination: Client-side with configurable page size

### State Management
- React hooks for local state management
- localStorage for favourites persistence
- Context not needed due to simple state structure

## 🚀 Build & Deploy

1. Build for production:
   ```bash
   npm run build
   ```

2. Preview the build:
   ```bash
   npm run preview
   ```

3. Deploy to any static hosting service (Vercel, Netlify, GitHub Pages)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **API Loading Issues**
   - Check internet connection
   - Verify REST Countries API is accessible
   - Check browser console for errors

2. **Build Errors**
   - Ensure all dependencies are installed
   - Check TypeScript configuration
   - Verify import paths

3. **Performance Issues**
   - Large datasets may cause initial loading delay
   - Filtering is optimized but may be slow with many active filters

### Development Tips

- Use browser dev tools to inspect API responses
- Check React DevTools for component state
- Monitor network tab for API calls
- Use console.log for debugging filter logic

---

**Note**: This project was built as an interview task demonstrating React.js skills, TypeScript usage, API integration, and modern web development practices.
