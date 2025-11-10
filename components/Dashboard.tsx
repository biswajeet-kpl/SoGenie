import React, { useState } from 'react';
import type { PerformanceData, PlatformPerformanceData, TimeSeriesDataPoint } from '../types';
import DashboardAndInsights from './tabs/DashboardAndInsights';

interface DashboardProps {
  postPerformance: PerformanceData[];
  campaignPerformance: PerformanceData[];
  freePlatformPerformance: PlatformPerformanceData[];
  paidPlatformPerformance: PlatformPerformanceData[];
  freeTimeSeriesData: TimeSeriesDataPoint[];
  paidTimeSeriesData: TimeSeriesDataPoint[];
  onDateRangeChange: (days: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({
    postPerformance,
    campaignPerformance,
    freePlatformPerformance,
    paidPlatformPerformance,
    freeTimeSeriesData,
    paidTimeSeriesData,
    onDateRangeChange
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'free' | 'paid'>('free');

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-neutral-800">Dashboard</h2>
        <p className="text-neutral-600 mt-1">Analyze the performance of your posts and campaigns.</p>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2 p-1 bg-neutral-200 rounded-lg">
          <button
            onClick={() => setActiveSubTab('free')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeSubTab === 'free' ? 'bg-white text-primary shadow-sm' : 'text-neutral-600 hover:bg-neutral-300'
            }`}
          >
            Free Posts
          </button>
          <button
            onClick={() => setActiveSubTab('paid')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeSubTab === 'paid' ? 'bg-white text-primary shadow-sm' : 'text-neutral-600 hover:bg-neutral-300'
            }`}
          >
            Paid Campaigns
          </button>
        </div>
      </div>
      
      {activeSubTab === 'free' && (
          <DashboardAndInsights
              key="free"
              title="Free Posts Performance"
              postData={postPerformance}
              platformData={freePlatformPerformance}
              timeSeriesData={freeTimeSeriesData}
              onDateRangeChange={onDateRangeChange}
          />
      )}
      {activeSubTab === 'paid' && (
          <DashboardAndInsights
              key="paid"
              title="Paid Campaigns Performance"
              postData={campaignPerformance}
              platformData={paidPlatformPerformance}
              timeSeriesData={paidTimeSeriesData}
              onDateRangeChange={onDateRangeChange}
          />
      )}
    </div>
  );
};

export default Dashboard;