import type { BusinessProfile, Post, Campaign, PerformanceMetrics, PlatformPerformanceData, PerformanceData, TimeSeriesDataPoint } from '../types';
import { PLATFORMS } from '../constants';

// MOCK DATA GENERATION
export const getMockBusinessProfile = (): BusinessProfile => ({
  name: 'Clay & Co.',
  description: 'A small business selling unique, handmade pottery and ceramics. We also offer weekend pottery workshops for beginners.',
  objective: 'Increase brand awareness',
  budget: 500,
});

export const getMockPosts = (): Post[] => [
  {
    id: 'post-1',
    platformIds: ['instagram', 'facebook'],
    content: "✨ Just unveiled! Our new 'Earth & Sky' collection is now available. Which piece speaks to you? #handmade #potterylove #ceramics",
    imageUrl: `https://picsum.photos/seed/post1/1080/1080`,
    timestamp: '2 hours ago',
  },
  {
    id: 'post-2',
    platformIds: ['youtube'],
    content: "Go behind the scenes! Watch how we create our signature mugs from a lump of clay to a finished masterpiece. Full tutorial video linked.",
    imageUrl: `https://picsum.photos/seed/post2/1280/720`,
    timestamp: '1 day ago',
  },
  {
    id: 'post-3',
    platformIds: ['x'],
    content: "Quick poll! What kind of workshop should we host next? A) Vase making B) Glazing techniques. Vote below! #potteryclass #ceramics",
    imageUrl: `https://picsum.photos/seed/post3/1024/512`,
    timestamp: '3 days ago',
  }
];

export const getMockCampaigns = (): Campaign[] => [
    {
        id: 'campaign-1',
        name: 'Holiday Special 2024',
        objective: 'Drive sales',
        budget: 500,
        adCopy: "Find the perfect, one-of-a-kind gift this holiday season. Our handmade ceramics are 20% off for a limited time!",
        targetAudience: "Adults aged 25-55 interested in home decor, handmade goods, and unique gifts.",
        platforms: ['facebook', 'instagram'],
        status: 'Active',
        startDate: '2024-11-25',
        endDate: '2024-12-25',
    },
    {
        id: 'campaign-2',
        name: 'Beginner Workshop Promo',
        objective: 'Generate leads',
        budget: 250,
        adCopy: "Unleash your inner artist! Sign up for our weekend pottery workshops and learn a new skill. No experience necessary.",
        targetAudience: "Local residents aged 18-40 looking for creative hobbies and weekend activities.",
        platforms: ['facebook'],
        status: 'Completed',
        startDate: '2024-10-01',
        endDate: '2024-10-31',
    }
];

const generatePerformanceMetrics = (baseImpressions: number, days: number) => {
    const multiplier = days / 30;
    const impressions = Math.floor(baseImpressions * multiplier * (0.8 + Math.random() * 0.4));
    const clicks = Math.floor(impressions * (Math.random() * 0.05 + 0.01));
    const conversions = Math.floor(clicks * (Math.random() * 0.1 + 0.02));
    const ctr = impressions > 0 ? clicks / impressions : 0;
    return { impressions, clicks, conversions, ctr };
}

export const getMockPostPerformance = (posts: Post[], days: number): PerformanceData[] => posts.map(post => {
    const metrics = generatePerformanceMetrics(15000, days);
    return {
        id: post.id,
        name: post.content,
        imageUrl: post.imageUrl,
        platformIds: post.platformIds,
        ...metrics,
    };
});

export const getMockCampaignPerformance = (campaigns: Campaign[], days: number): PerformanceData[] => campaigns.map(campaign => {
    const metrics = generatePerformanceMetrics(40000, days);
    return {
        id: campaign.id,
        name: campaign.name,
        platformIds: campaign.platforms,
        ...metrics,
    };
});

export const getMockPlatformPerformanceData = (type: 'free' | 'paid', days: number, activePlatformIds: string[]): PlatformPerformanceData[] => {
    const defaultPlatforms = type === 'free' ? ['instagram', 'facebook', 'youtube', 'x'] : ['instagram', 'facebook'];
    const platformIdSet = new Set(activePlatformIds.length > 0 ? activePlatformIds : defaultPlatforms);
    
    return Array.from(platformIdSet).map(platformId => {
        const platformName = PLATFORMS[platformId]?.name || platformId;
        const baseImpressions = platformId === 'instagram' ? (type === 'free' ? 20000 : 50000) : (type === 'free' ? 15000 : 30000);
        const metrics = generatePerformanceMetrics(baseImpressions, days);
        return {
            id: platformName,
            platform: platformName,
            ...metrics
        };
    });
};

export const getMockTimeSeriesData = (days: number, platforms: string[]): TimeSeriesDataPoint[] => {
    // FIX: Corrected variable declaration from `=>` to `=`. This syntax error caused all subsequent errors in this function.
    const data: TimeSeriesDataPoint[] = [];
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        
        const dataPoint: TimeSeriesDataPoint = {
            date: date.toISOString().split('T')[0],
        };

        platforms.forEach((platform, index) => {
            dataPoint[platform] = Math.floor(Math.max(0, (2500 / (index + 1)) + Math.random() * 1000 - (i * (10 / (index+1)))));
        });

        data.push(dataPoint);
    }
    return data;
};