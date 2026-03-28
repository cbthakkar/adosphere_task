import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Avatar,
  Chip
} from '@mui/material';
import { Country } from '../types/country';

interface CountryDetailModalProps {
  country: Country | null;
  open: boolean;
  onClose: () => void;
}

const CountryDetailModal: React.FC<CountryDetailModalProps> = ({
  country,
  open,
  onClose
}) => {
  if (!country) return null;

  const formatPopulation = (pop: number) => {
    return new Intl.NumberFormat('en-US').format(pop);
  };

  const getLanguageList = () => {
    return Object.values(country.languages || {}).join(', ');
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar 
            src={country.flags.png} 
            alt={country.flags.alt}
            variant="square"
            sx={{ width: 60, height: 40 }}
          />
          <Typography variant="h6">{country.name.common}</Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
          <Box>
            <Typography variant="subtitle2" color="textSecondary">
              Official Name
            </Typography>
            <Typography variant="body1" gutterBottom>
              {country.name.official}
            </Typography>
          </Box>
          
          <Box>
            <Typography variant="subtitle2" color="textSecondary">
              Capital
            </Typography>
            <Typography variant="body1" gutterBottom>
              {country.capital && country.capital.length > 0 
                ? country.capital.join(', ') 
                : 'N/A'}
            </Typography>
          </Box>

          <Box>
            <Typography variant="subtitle2" color="textSecondary">
              Region
            </Typography>
            <Typography variant="body1" gutterBottom>
              {country.region}
            </Typography>
          </Box>


          <Box>
            <Typography variant="subtitle2" color="textSecondary">
              Population
            </Typography>
            <Typography variant="body1" gutterBottom>
              {formatPopulation(country.population)}
            </Typography>
          </Box>

          <Box>
            <Typography variant="subtitle2" color="textSecondary">
              Area
            </Typography>
            <Typography variant="body1" gutterBottom>
              {country.area ? `${country.area.toLocaleString()} km²` : 'N/A'}
            </Typography>
          </Box>

          <Box sx={{ gridColumn: '1 / -1' }}>
            <Typography variant="subtitle2" color="textSecondary">
              Languages
            </Typography>
            <Typography variant="body1" gutterBottom>
              {getLanguageList() || 'N/A'}
            </Typography>
          </Box>

          <Box sx={{ gridColumn: '1 / -1' }}>
            <Typography variant="subtitle2" color="textSecondary">
              Continents
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
              {country.continents.map((continent) => (
                <Chip key={continent} label={continent} size="small" />
              ))}
            </Box>
          </Box>

          <Box sx={{ gridColumn: '1 / -1' }}>
            <Typography variant="subtitle2" color="textSecondary">
              Status
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
              <Chip 
                label={country.independent ? 'Independent' : 'Dependent'} 
                color={country.independent ? 'success' : 'default'}
                size="small" 
              />
            </Box>
          </Box>

        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default CountryDetailModal;
