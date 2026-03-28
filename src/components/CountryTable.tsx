import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  IconButton,
  Box,
  Avatar
} from '@mui/material';
import { Favorite, FavoriteBorder } from '@mui/icons-material';
import { Country } from '../types/country';

interface CountryTableProps {
  countries: Country[];
  favourites: string[];
  onToggleFavourite: (countryCode: string) => void;
  onRowClick: (country: Country) => void;
  isAdmin: boolean;
}

type SortField = 'name' | 'population';
type SortDirection = 'asc' | 'desc';

const CountryTable: React.FC<CountryTableProps> = ({
  countries,
  favourites,
  onToggleFavourite,
  onRowClick,
  isAdmin
}) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (field: SortField) => {
    const isAsc = sortField === field && sortDirection === 'asc';
    setSortDirection(isAsc ? 'desc' : 'asc');
    setSortField(field);
  };

  const sortedCountries = React.useMemo(() => {
    return [...countries].sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      if (sortField === 'name') {
        aValue = a.name.common.toLowerCase();
        bValue = b.name.common.toLowerCase();
      } else {
        aValue = a.population;
        bValue = b.population;
      }

      if (aValue < bValue) {
        return sortDirection === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [countries, sortField, sortDirection]);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const formatPopulation = (pop: number) => {
    return new Intl.NumberFormat('en-US').format(pop);
  };

  return (
    <Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Flag</TableCell>
              <TableCell 
                onClick={() => handleSort('name')}
                style={{ cursor: 'pointer', userSelect: 'none' }}
              >
                Country Name {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableCell>
              <TableCell>Capital</TableCell>
              <TableCell>Region</TableCell>
              <TableCell 
                onClick={() => handleSort('population')}
                style={{ cursor: 'pointer', userSelect: 'none' }}
              >
                Population {sortField === 'population' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableCell>
              {isAdmin && <TableCell>Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedCountries
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((country) => (
                <TableRow 
                  key={country.cca2}
                  hover
                  onClick={() => onRowClick(country)}
                  style={{ cursor: 'pointer' }}
                >
                  <TableCell>
                    <Avatar 
                      src={country.flags.png} 
                      alt={country.flags.alt}
                      variant="square"
                      sx={{ width: 40, height: 30 }}
                    />
                  </TableCell>
                  <TableCell>{country.name.common}</TableCell>
                  <TableCell>
                    {country.capital && country.capital.length > 0 
                      ? country.capital[0] 
                      : 'N/A'}
                  </TableCell>
                  <TableCell>{country.region}</TableCell>
                  <TableCell>{formatPopulation(country.population)}</TableCell>
                  {isAdmin && (
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <IconButton
                        onClick={() => onToggleFavourite(country.cca2)}
                        color="primary"
                      >
                        {favourites.includes(country.cca2) ? (
                          <Favorite />
                        ) : (
                          <FavoriteBorder />
                        )}
                      </IconButton>
                    </TableCell>
                  )}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={countries.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
};

export default CountryTable;
