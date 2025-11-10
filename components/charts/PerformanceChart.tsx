
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface PerformanceChartProps {
  data: { platform: string; value: number }[];
}

const COLORS = ['#8B5CF6', '#EC4899', '#6366F1', '#D946EF', '#A78BFA' ];

const PerformanceChart: React.FC<PerformanceChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 20,
          left: -10,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="platform" tick={{ fill: '#737373', fontSize: 12 }} />
        <YAxis tick={{ fill: '#737373', fontSize: 12 }} unit="%" />
        <Tooltip
          cursor={{ fill: 'rgba(245, 245, 245, 0.5)' }}
          contentStyle={{
            backgroundColor: '#ffffff',
            border: '1px solid #d4d4d4',
            borderRadius: '0.5rem',
          }}
        />
        <Bar dataKey="value" name="Performance" unit="%">
            {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default PerformanceChart;