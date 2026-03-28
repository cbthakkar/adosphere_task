import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { CountryChartData } from '../types/country';

interface PopulationChartProps {
  data: CountryChartData[];
}

const PopulationChart: React.FC<PopulationChartProps> = ({ data }) => {
  const formatPopulation = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  };

  return (
    <div style={{ width: '100%', height: 400 }}>
      <h3>Top 10 Countries by Population</h3>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 60,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="name" 
            angle={-45}
            textAnchor="end"
            height={100}
            interval={0}
          />
          <YAxis tickFormatter={formatPopulation} />
          <Tooltip 
            formatter={(value: any) => formatPopulation(value)}
            labelStyle={{ color: '#000' }}
          />
          <Legend />
          <Bar dataKey="population" fill="#1976d2" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PopulationChart;
