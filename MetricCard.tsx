
import React from 'react';
// FIX: Replaced placeholder content and adjusted import paths to be relative to the root directory.
import type { Metric } from './types';
import Card from './components/common/Card';

interface MetricCardProps {
  title: string;
  metric: Metric;
}

const ArrowUpIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
);

const ArrowDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);


const MetricCard: React.FC<MetricCardProps> = ({ title, metric }) => {
  const isPositive = metric.change >= 0;
  const changeColor = isPositive ? 'text-green-600' : 'text-red-600';

  return (
    <Card className="p-5">
      <h3 className="text-sm font-medium text-neutral-500 truncate">{title}</h3>
      <div className="mt-1 flex items-baseline justify-between">
        <p className="text-3xl font-semibold text-neutral-800">
          {metric.value.toLocaleString()}
        </p>
        <div className={`flex items-center text-sm font-semibold ${changeColor}`}>
            {isPositive ? <ArrowUpIcon className="h-5 w-5" /> : <ArrowDownIcon className="h-5 w-5" />}
            <span>{Math.abs(metric.change)}%</span>
        </div>
      </div>
    </Card>
  );
};

export default MetricCard;
