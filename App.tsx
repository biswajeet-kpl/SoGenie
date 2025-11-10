import React, { useState } from 'react';
import Onboarding from './components/Onboarding';
import TabNavigation from './components/TabNavigation';
import Dashboard from './components/Dashboard';
import PostsAndCampaignsTab from './components/tabs/PostsAndCampaigns';
import ProfileTab from './components/tabs/Profile';
import OAuthFlowModal from './components/OAuthFlowModal';

import type { BusinessProfile, Post, Campaign, LinkedAccountsState, Platform } from './types';
import { TabID } from './constants';
import { getMockPostPerformance, getMockCampaignPerformance, getMockPlatformPerformanceData, getMockTimeSeriesData } from './services/mockDataService';
import { MARKETING_OBJECTIVES } from './constants';

const App: React.FC = () => {
  // State Management
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [activeTab, setActiveTab] = useState<TabID>(TabID.Dashboard);
  
  // Data State - Initialized as empty, to be populated by user/AI
  const [profile, setProfile] = useState<BusinessProfile>({
    name: '',
    description: '',
    objective: MARKETING_OBJECTIVES[0],
    budget: 0,
  });
  const [posts, setPosts] = useState<Post[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  const [linkedAccounts, setLinkedAccounts] = useState<LinkedAccountsState>({});
  const [dateRange, setDateRange] = useState<number>(30);


  // Modal State for OAuth flow
  const [isLinking, setIsLinking] = useState(false);
  const [platformToLink, setPlatformToLink] = useState<Platform | null>(null);

  // Handlers
  const handleOnboardingComplete = (finalProfile: BusinessProfile) => {
    setProfile(finalProfile);
    setIsOnboarded(true);
    setActiveTab(TabID.Dashboard);
  };

  const handleAddCampaign = (newCampaign: Campaign) => {
    setCampaigns(prev => [newCampaign, ...prev]);
    setActiveTab(TabID.PostsAndCampaigns); // Switch to see the new campaign
  };
  
  const handleAddPost = (newPost: Post) => {
    setPosts(prev => [newPost, ...prev]);
  };

  const handleStartLinkPlatform = (platform: Platform) => {
    setPlatformToLink(platform);
    setIsLinking(true);
  };

  const handleUnlinkPlatform = (platformId: string) => {
    setLinkedAccounts(prev => {
      const newAccounts = { ...prev };
      delete newAccounts[platformId];
      return newAccounts;
    });
  };

  const handleOAuthComplete = (platformId: string, profileData: { name: string, handle: string }) => {
    setLinkedAccounts(prev => ({
      ...prev,
      [platformId]: {
        profileName: profileData.name,
        profileHandle: profileData.handle
      }
    }));
  };
  
  // Derived state for dashboard performance data
  const postPerformance = getMockPostPerformance(posts, dateRange);
  const campaignPerformance = getMockCampaignPerformance(campaigns, dateRange);
  const freePlatformPerformance = getMockPlatformPerformanceData('free', dateRange, posts.map(p => p.platformIds).flat());
  const paidPlatformPerformance = getMockPlatformPerformanceData('paid', dateRange, campaigns.map(c => c.platforms).flat());
  const freeTimeSeriesData = getMockTimeSeriesData(dateRange, ['Instagram', 'Facebook', 'YouTube', 'X']);
  const paidTimeSeriesData = getMockTimeSeriesData(dateRange, ['Instagram', 'Facebook']);

  const renderContent = () => {
    if (!isOnboarded) {
      return (
        <div className="mt-8">
            <Onboarding 
                onOnboardingComplete={handleOnboardingComplete}
                linkedAccounts={linkedAccounts}
                onStartLinkPlatform={handleStartLinkPlatform}
                onUnlinkPlatform={handleUnlinkPlatform}
            />
        </div>
      );
    }

    switch (activeTab) {
      case TabID.Dashboard:
        return <Dashboard 
          postPerformance={postPerformance}
          campaignPerformance={campaignPerformance}
          freePlatformPerformance={freePlatformPerformance}
          paidPlatformPerformance={paidPlatformPerformance}
          freeTimeSeriesData={freeTimeSeriesData}
          paidTimeSeriesData={paidTimeSeriesData}
          onDateRangeChange={setDateRange}
        />;
      case TabID.PostsAndCampaigns:
        return <PostsAndCampaignsTab
            profile={profile}
            posts={posts}
            campaigns={campaigns}
            onAddCampaign={handleAddCampaign}
            onAddPost={handleAddPost}
        />;
      case TabID.Profile:
        return <ProfileTab 
            profile={profile}
            onProfileChange={setProfile}
            linkedAccounts={linkedAccounts}
            onStartLinkPlatform={handleStartLinkPlatform}
            onUnlinkPlatform={handleUnlinkPlatform}
        />;
      default:
        return <Dashboard 
          postPerformance={postPerformance}
          campaignPerformance={campaignPerformance}
          freePlatformPerformance={freePlatformPerformance}
          paidPlatformPerformance={paidPlatformPerformance}
          freeTimeSeriesData={freeTimeSeriesData}
          paidTimeSeriesData={paidTimeSeriesData}
          onDateRangeChange={setDateRange}
        />;
    }
  };

  return (
    <div className="bg-neutral-100 min-h-screen font-sans">
      {isOnboarded && <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />}
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {renderContent()}
      </main>

      <OAuthFlowModal 
        isOpen={isLinking}
        onClose={() => setIsLinking(false)}
        platform={platformToLink}
        onComplete={handleOAuthComplete}
      />
    </div>
  );
};

export default App;