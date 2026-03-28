import React, { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Typography,
  Box,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  AppBar,
  Toolbar,
  IconButton,
  CssBaseline,
  ThemeProvider,
  createTheme
} from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

import { countryApi } from './services/api';
import { Country, CountryChartData, RegionData } from './types/country';
import PopulationChart from './components/PopulationChart';
import RegionChart from './components/RegionChart';
import Filters from './components/Filters';
import CountryTable from './components/CountryTable';
import CountryDetailModal from './components/CountryDetailModal';

type UserRole = 'admin' | 'viewer';
type TabValue = 0 | 1 | 2;

interface TabPanelProps {
  children?: React.ReactNode;
  index: TabValue;
  value: TabValue;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
};

const App: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filter states
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Role and UI states
  const [userRole, setUserRole] = useState<UserRole>('viewer');
  const [darkMode, setDarkMode] = useState(false);
  const [currentTab, setCurrentTab] = useState<TabValue>(0);
  
  // Modal states
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  
  // Favourites state
  const [favourites, setFavourites] = useState<string[]>([]);

  // Load favourites from localStorage
  useEffect(() => {
    const savedFavourites = localStorage.getItem('countryFavourites');
    if (savedFavourites) {
      setFavourites(JSON.parse(savedFavourites));
    }
  }, []);

  // Save favourites to localStorage
  useEffect(() => {
    localStorage.setItem('countryFavourites', JSON.stringify(favourites));
  }, [favourites]);

  // Fetch countries data
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const data = await countryApi.getAllCountries();
        setCountries(data);
        setFilteredCountries(data);
      } catch (err) {
        setError('Failed to load country data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = countries;

    // Region filter
    if (selectedRegion) {
      filtered = filtered.filter(country => country.region === selectedRegion);
    }

    // Language filter
    if (selectedLanguages.length > 0) {
      filtered = filtered.filter(country => {
        const countryLanguages = Object.values(country.languages || {});
        return selectedLanguages.some(lang => countryLanguages.includes(lang));
      });
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(country =>
        country.name.common.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredCountries(filtered);
  }, [countries, selectedRegion, selectedLanguages, searchQuery]);

  // Get unique regions and languages
  const regions = useMemo(() => {
    const uniqueRegions = [...new Set(countries.map(c => c.region))];
    return uniqueRegions.filter(Boolean).sort();
  }, [countries]);

  const languages = useMemo(() => {
    const allLanguages = countries.flatMap(c => Object.values(c.languages || {}));
    const uniqueLanguages = [...new Set(allLanguages)];
    return uniqueLanguages.filter(Boolean).sort();
  }, [countries]);

  // Prepare chart data
  const populationChartData = useMemo((): CountryChartData[] => {
    return [...filteredCountries]
      .sort((a, b) => b.population - a.population)
      .slice(0, 10)
      .map(country => ({
        name: country.name.common,
        population: country.population,
        region: country.region
      }));
  }, [filteredCountries]);

  const regionChartData = useMemo((): RegionData[] => {
    const regionCounts = filteredCountries.reduce((acc, country) => {
      acc[country.region] = (acc[country.region] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(regionCounts).map(([name, value]) => ({
      name,
      value
    }));
  }, [filteredCountries]);

  // Get favourite countries
  const favouriteCountries = useMemo(() => {
    return countries.filter(country => favourites.includes(country.cca2));
  }, [countries, favourites]);

  // Event handlers
  const handleToggleFavourite = (countryCode: string) => {
    setFavourites(prev => 
      prev.includes(countryCode)
        ? prev.filter(code => code !== countryCode)
        : [...prev, countryCode]
    );
  };

  const handleRowClick = (country: Country) => {
    setSelectedCountry(country);
    setModalOpen(true);
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: TabValue) => {
    setCurrentTab(newValue);
  };

  // Theme setup
  const theme = useMemo(() =>
    createTheme({
      palette: {
        mode: darkMode ? 'dark' : 'light',
      },
    }), [darkMode]
  );

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Typography variant="h6" sx={{ mt: 4, textAlign: 'center' }}>
          Loading country data...
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Typography variant="h6" color="error" sx={{ mt: 4, textAlign: 'center' }}>
          {error}
        </Typography>
      </Container>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Interactive Public Data Dashboard
          </Typography>
          
          <FormControl size="small" sx={{ minWidth: 120, mr: 2 }}>
            <InputLabel id="role-select-label">Role</InputLabel>
            <Select
              labelId="role-select-label"
              value={userRole}
              label="Role"
              onChange={(e) => setUserRole(e.target.value as UserRole)}
            >
              <MenuItem value="viewer">Viewer</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </Select>
          </FormControl>

          <FormControlLabel
            control={
              <Switch
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
                color="default"
              />
            }
            label={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
              </Box>
            }
          />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={currentTab} onChange={handleTabChange}>
            <Tab label="Dashboard" />
            <Tab label="Countries Table" />
            {userRole === 'admin' && <Tab label="Favourites" />}
          </Tabs>
        </Box>

        <TabPanel value={currentTab} index={0}>
          <Box sx={{ mb: 4 }}>
            <Filters
              regions={regions}
              languages={languages}
              selectedRegion={selectedRegion}
              selectedLanguages={selectedLanguages}
              searchQuery={searchQuery}
              onRegionChange={setSelectedRegion}
              onLanguageChange={setSelectedLanguages}
              onSearchChange={setSearchQuery}
            />
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
            <PopulationChart data={populationChartData} />
            <RegionChart data={regionChartData} />
          </Box>
        </TabPanel>

        <TabPanel value={currentTab} index={1}>
          <Filters
            regions={regions}
            languages={languages}
            selectedRegion={selectedRegion}
            selectedLanguages={selectedLanguages}
            searchQuery={searchQuery}
            onRegionChange={setSelectedRegion}
            onLanguageChange={setSelectedLanguages}
            onSearchChange={setSearchQuery}
          />
          
          <CountryTable
            countries={filteredCountries}
            favourites={favourites}
            onToggleFavourite={handleToggleFavourite}
            onRowClick={handleRowClick}
            isAdmin={userRole === 'admin'}
          />
        </TabPanel>

        {userRole === 'admin' && (
          <TabPanel value={currentTab} index={2}>
            <Typography variant="h6" gutterBottom>
              Favourite Countries ({favouriteCountries.length})
            </Typography>
            
            <CountryTable
              countries={favouriteCountries}
              favourites={favourites}
              onToggleFavourite={handleToggleFavourite}
              onRowClick={handleRowClick}
              isAdmin={true}
            />
          </TabPanel>
        )}

        <CountryDetailModal
          country={selectedCountry}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      </Container>
    </ThemeProvider>
  );
};

export default App;
