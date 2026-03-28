import axios from 'axios';
import { Country } from '../types/country';

const API_BASE_URL = 'https://restcountries.com/v3.1';

export const countryApi = {
  getAllCountries: async (): Promise<Country[]> => {
    try {
      // API v3.1 requires specifying fields and limits to 10 fields max
      const fields = 'name,capital,region,population,flags,languages,area,cca2,independent,continents';
      const response = await axios.get<Country[]>(`${API_BASE_URL}/all?fields=${fields}`);
      console.log(response.data, '112211');
      return response.data;
    } catch (error) {
      console.error('Error fetching countries:', error);
      throw new Error('Failed to fetch country data');
    }
  }
};
