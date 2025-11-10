
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { TimeSeriesDataPoint } from '../../types';

interface TimeSeriesChartProps {
  data: TimeSeriesDataPoint[];
}

const COLORS = ['#8B5CF6', '#EC4899', '#6366F1', '#D946EF', '#A78BFA' ];

const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="text-center text-neutral-500">Not enough data to display chart.</div>;
  }

  const keys = Object.keys(data[0]).filter(key => key !== 'date');

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 20,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis 
            dataKey="date" 
            tick={{ fill: '#737373', fontSize: 12 }} 
            tickFormatter={(str) => {
                const date = new Date(str);
                return `${date.getMonth() + 1}/${date.getDate()}`;
            }}
        />
        <YAxis tick={{ fill: '#737373', fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            backgroundColor: '#ffffff',
            border: '1px solid #d4d4d4',
            borderRadius: '0.5rem',
          }}
        />
        <Legend />
        {keys.map((key, index) => (
          <Line 
            key={key} 
            type="monotone" 
            dataKey={key} 
            stroke={COLORS[index % COLORS.length]} 
            strokeWidth={2}
            dot={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
};

export default TimeSeriesChart;