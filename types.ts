import React from 'react';

// Core Business & Marketing Types
export interface BusinessProfile {
  name: string;
  description: string;
  objective: string;
  budget: number;
}

export interface Platform {
  id: string;
  name: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  rationale?: string;
}

export interface Post {
  id: string;
  platformIds: string[];
  content: string;
  imageUrl: string;
  timestamp: string;
}

export interface Campaign {
  id: string;
  name: string;
  objective: string;
  budget: number;
  adCopy: string;
  targetAudience: string;
  platforms: string[];
  status: 'Active' | 'Paused' | 'Completed';
  startDate: string;
  endDate: string;
}

// Performance & Metrics Types
export interface Metric {
  value: number;
  change: number; // Percentage change
}

export interface PerformanceMetrics {
  engagement: Metric;
  reach: Metric;
  clicks: Metric;
  conversions: Metric;
  performanceByPlatform: { platform: string; value: number }[]; // Platform performance as percentage
}

export interface PerformanceData {
    id: string;
    name: string;
    impressions: number;
    clicks: number;
    ctr: number;
    conversions: number;
    platformIds?: string[];
    imageUrl?: string;
}

export interface PlatformPerformanceData {
    id: string; // Added for DataTable key
    platform: string;
    impressions: number;
    clicks: number;
    ctr: number;
    conversions: number;
}

export interface TimeSeriesDataPoint {
    date: string;
    [key: string]: number | string; // e.g., Instagram: 1000, Facebook: 800
}


// Account & State Management Types
export interface LinkedAccount {
  profileName: string;
  profileHandle: string;
}

export type LinkedAccountsState = Record<string, LinkedAccount>;