import React, { useState } from 'react';
import type { PerformanceData, PlatformPerformanceData, TimeSeriesDataPoint } from '../../types';
import Insights from '../Insights';
import DateRangePicker from '../DateRangePicker';
import DataTable from '../DataTable';
import TimeSeriesChart from '../charts/TimeSeriesChart';
import Card from '../common/Card';
import PlatformIcon from '../PlatformIcon';

interface DashboardAndInsightsProps {
    title: string;
    postData: PerformanceData[];
    platformData: PlatformPerformanceData[];
    timeSeriesData: TimeSeriesDataPoint[];
    onDateRangeChange: (days: number) => void;
}

const DashboardAndInsights: React.FC<DashboardAndInsightsProps> = ({ title, postData, platformData, timeSeriesData, onDateRangeChange }) => {
    const [activeView, setActiveView] = useState<'post' | 'time'>('post');

    const postColumns = [
        {
            header: 'Post',
            accessor: 'name',
            render: (item: PerformanceData) => (
                <div className="flex items-center space-x-3">
                    {item.imageUrl && (
                        <img src={item.imageUrl} alt="Post visual" className="w-12 h-12 rounded-md object-cover flex-shrink-0" />
                    )}
                    <p className="text-sm text-neutral-700 line-clamp-2">{item.name}</p>
                </div>
            )
        },
        {
            header: 'Platform',
            accessor: 'platformIds',
            render: (item: PerformanceData) => (
                <div className="flex items-center space-x-2">
                    {item.platformIds?.map(id => <PlatformIcon key={id} platformId={id} className="w-5 h-5 text-neutral-500" />)}
                </div>
            )
        },
        { header: 'Impressions', accessor: 'impressions', render: (item: PerformanceData) => item.impressions.toLocaleString() },
        { header: 'Clicks', accessor: 'clicks', render: (item: PerformanceData) => item.clicks.toLocaleString() },
        { header: 'CTR', accessor: 'ctr', render: (item: PerformanceData) => `${(item.ctr * 100).toFixed(2)}%` },
        { header: 'Conversions', accessor: 'conversions', render: (item: PerformanceData) => item.conversions.toLocaleString() },
    ];
    
    const platformColumns = [
        {
            header: 'Platform',
            accessor: 'platform',
            render: (item: PlatformPerformanceData) => (
                <div className="flex items-center space-x-3">
                    <PlatformIcon platformId={item.platform.toLowerCase()} className="w-6 h-6 text-neutral-700" />
                    <span className="font-medium">{item.platform}</span>
                </div>
            )
        },
        { header: 'Impressions', accessor: 'impressions', render: (item: PlatformPerformanceData) => item.impressions.toLocaleString() },
        { header: 'Clicks', accessor: 'clicks', render: (item: PlatformPerformanceData) => item.clicks.toLocaleString() },
        { header: 'CTR', accessor: 'ctr', render: (item: PlatformPerformanceData) => `${(item.ctr * 100).toFixed(2)}%` },
        { header: 'Conversions', accessor: 'conversions', render: (item: PlatformPerformanceData) => item.conversions.toLocaleString() },
    ];

    return (
        <div className="space-y-6">
            <Insights title={title} postData={postData} platformData={platformData} />
            <Card>
                <div className="p-6">
                    <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                        <div className="flex items-center space-x-2 p-1 bg-neutral-100 rounded-lg">
                           <button
                                onClick={() => setActiveView('post')}
                                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${activeView === 'post' ? 'bg-white text-primary shadow-sm' : 'text-neutral-600 hover:bg-neutral-200'}`}>
                                Post based
                            </button>
                            <button
                                onClick={() => setActiveView('time')}
                                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${activeView === 'time' ? 'bg-white text-primary shadow-sm' : 'text-neutral-600 hover:bg-neutral-200'}`}>
                                Time based
                            </button>
                        </div>
                        <DateRangePicker onRangeChange={onDateRangeChange} />
                    </div>

                    {activeView === 'post' && <DataTable columns={postColumns} data={postData} />}
                    {activeView === 'time' && (
                        <div className="space-y-8">
                            <div className="h-80 w-full">
                                <TimeSeriesChart data={timeSeriesData} />
                            </div>
                            <DataTable columns={platformColumns} data={platformData} />
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default DashboardAndInsights;