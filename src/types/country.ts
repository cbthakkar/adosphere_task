export interface Country {
  name: {
    common: string;
    official: string;
  };
  capital: string[];
  region: string;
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
  cca2: string;
  independent: boolean;
  continents: string[];
}

export interface CountryChartData {
  name: string;
  population: number;
  region: string;
}

export interface RegionData {
  name: string;
  value: number;
}
