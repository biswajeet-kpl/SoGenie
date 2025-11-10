import React, { useState } from 'react';
import type { Campaign } from '../../../types';
import Card from '../../common/Card';
import DataTable from '../../DataTable';
import Insights from '../../Insights';
import TimeSeriesChart from '../../charts/TimeSeriesChart';
import { getMockCampaignPerformance, getMockPlatformPerformanceData, getMockTimeSeriesData } from '../../../services/mockDataService';
import DateRangePicker from '../../DateRangePicker';

interface PaidCampaignsViewProps {
  campaigns: Campaign[];
}

const PaidCampaignsView: React.FC<PaidCampaignsViewProps> = ({ campaigns }) => {
  const [timeRange, setTimeRange] = useState(30);
  const timeSeriesData = getMockTimeSeriesData(timeRange, ['Instagram', 'Facebook']);
  
  const columns = [
    {
      header: 'Campaign Name',
      accessor: 'name',
      render: (item: Campaign) => (
        <div>
          <p className="font-semibold">{item.name}</p>
          <p className="text-sm text-neutral-500">{item.objective}</p>
        </div>
      )
    },
    { header: 'Status', accessor: 'status', render: (item: Campaign) => (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-800'}`}>
            {item.status}
        </span>
    )},
    { header: 'Budget', accessor: 'budget', render: (item: Campaign) => `$${item.budget.toLocaleString()}` },
    { header: 'Platforms', accessor: 'platforms', render: (item: Campaign) => <span className="capitalize">{item.platforms.join(', ')}</span> },
    { header: 'Duration', accessor: 'duration', render: (item: Campaign) => `${item.startDate} to ${item.endDate}` },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <div className="p-6">
                    <h3 className="text-lg font-semibold text-neutral-800 mb-4">All Campaigns</h3>
                    {campaigns.length === 0 ? (
                        <div className="text-center p-10 border-2 border-dashed border-neutral-200 rounded-lg">
                            <h4 className="text-lg font-semibold text-neutral-700">No campaigns created yet.</h4>
                            <p className="text-neutral-500 mt-2">Click the "+ Create New Campaign" button to design and launch your first AI-powered ad campaign.</p>
                        </div>
                    ) : (
                        <DataTable columns={columns} data={campaigns} />
                    )}
                </div>
            </Card>
        </div>
        <div className="space-y-8">
            <Card>
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-neutral-800">Paid Performance</h3>
                        <DateRangePicker onRangeChange={setTimeRange} />
                    </div>
                    <div className="h-80">
                        <TimeSeriesChart data={timeSeriesData} />
                    </div>
                </div>
            </Card>
            <Insights title="Paid Campaign Performance" postData={getMockCampaignPerformance(campaigns, timeRange)} platformData={getMockPlatformPerformanceData('paid', timeRange, campaigns.map(c=>c.platforms).flat())} />
        </div>
    </div>
  );
};

export default PaidCampaignsView;