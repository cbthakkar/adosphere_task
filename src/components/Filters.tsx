import React from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Box,
  Chip
} from '@mui/material';

interface FiltersProps {
  regions: string[];
  languages: string[];
  selectedRegion: string;
  selectedLanguages: string[];
  searchQuery: string;
  onRegionChange: (region: string) => void;
  onLanguageChange: (languages: string[]) => void;
  onSearchChange: (query: string) => void;
}

const Filters: React.FC<FiltersProps> = ({
  regions,
  languages,
  selectedRegion,
  selectedLanguages,
  searchQuery,
  onRegionChange,
  onLanguageChange,
  onSearchChange
}) => {
  const handleLanguageToggle = (language: string) => {
    const newLanguages = selectedLanguages.includes(language)
      ? selectedLanguages.filter(l => l !== language)
      : [...selectedLanguages, language];
    onLanguageChange(newLanguages);
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
      <FormControl size="small" sx={{ minWidth: 150 }}>
        <InputLabel id="region-select-label">Region</InputLabel>
        <Select
          labelId="region-select-label"
          value={selectedRegion}
          label="Region"
          onChange={(e) => onRegionChange(e.target.value)}
        >
          <MenuItem value="">All Regions</MenuItem>
          {regions.map((region) => (
            <MenuItem key={region} value={region}>
              {region}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        size="small"
        label="Search Country"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        sx={{ minWidth: 200 }}
      />

      <Box sx={{ minWidth: 250 }}>
        <InputLabel sx={{ mb: 1, fontSize: '0.875rem' }}>Languages</InputLabel>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {languages.slice(0, 10).map((language) => (
            <Chip
              key={language}
              label={language}
              onClick={() => handleLanguageToggle(language)}
              color={selectedLanguages.includes(language) ? 'primary' : 'default'}
              size="small"
              clickable
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Filters;
