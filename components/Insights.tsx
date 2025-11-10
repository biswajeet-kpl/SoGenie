import React, { useState, useEffect, useCallback } from 'react';
import { analyzeMetrics } from '../services/geminiService';
import type { PerformanceData, PlatformPerformanceData } from '../types';
import Card from './common/Card';

interface InsightsProps {
    title: string;
    postData: PerformanceData[];
    platformData: PlatformPerformanceData[];
}

const Insights: React.FC<InsightsProps> = ({ title, postData, platformData }) => {
    const [insights, setInsights] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    const fetchInsights = useCallback(async () => {
        setIsLoading(true);
        try {
          const result = await analyzeMetrics(title, postData, platformData);
          setInsights(result);
        } catch (error) {
          console.error(error);
          setInsights("Sorry, we couldn't generate AI insights at this time. Please try again later.");
        } finally {
          setIsLoading(false);
        }
    }, [title, postData, platformData]);

    useEffect(() => {
        fetchInsights();
    }, [fetchInsights]);

    return (
        <Card>
            <div className="p-6">
                <div className="flex items-center mb-2">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-neutral-800">AI-Powered Insights</h3>
                </div>

                {isLoading ? (
                    <div className="space-y-2 animate-pulse">
                        <div className="h-4 bg-neutral-200 rounded w-full"></div>
                        <div className="h-4 bg-neutral-200 rounded w-5/6"></div>
                        <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
                    </div>
                ) : (
                    <p className="text-neutral-600 whitespace-pre-line">{insights}</p>
                )}
            </div>
        </Card>
    );
};

export default Insights;