import React, { useState } from 'react';
import type { BusinessProfile, Post, Campaign } from '../../types';
import DailyPostsView from './posts/DailyPostsView';
import PaidCampaignsView from './campaigns/PaidCampaignsView';
import CampaignCreator from '../CampaignCreator';
import Button from '../common/Button';

interface PostsAndCampaignsTabProps {
  profile: BusinessProfile;
  posts: Post[];
  campaigns: Campaign[];
  onAddCampaign: (campaign: Campaign) => void;
  onAddPost: (post: Post) => void;
}

type View = 'posts' | 'campaigns' | 'create_campaign';

const PostsAndCampaignsTab: React.FC<PostsAndCampaignsTabProps> = ({ profile, posts, campaigns, onAddCampaign, onAddPost }) => {
  const [activeView, setActiveView] = useState<View>('posts');

  const renderContent = () => {
    if (activeView === 'create_campaign') {
        return <CampaignCreator 
            profile={profile}
            onAddCampaign={(newCampaign) => {
                onAddCampaign(newCampaign);
                setActiveView('campaigns');
            }}
            onCancel={() => setActiveView('campaigns')}
        />;
    }
    return (
        <div className="space-y-8">
            {activeView === 'posts' && <DailyPostsView profile={profile} posts={posts} onAddPost={onAddPost} />}
            {activeView === 'campaigns' && <PaidCampaignsView campaigns={campaigns} />}
        </div>
    );
  };
  
  return (
    <div>
        {activeView !== 'create_campaign' && (
             <div className="flex justify-between items-center mb-8">
                <div className="flex items-center space-x-2 p-1 bg-neutral-200 rounded-lg">
                    <button onClick={() => setActiveView('posts')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeView === 'posts' ? 'bg-white text-primary shadow-sm' : 'text-neutral-600 hover:bg-neutral-300'}`}>
                        Daily Posts
                    </button>
                    <button onClick={() => setActiveView('campaigns')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeView === 'campaigns' ? 'bg-white text-primary shadow-sm' : 'text-neutral-600 hover:bg-neutral-300'}`}>
                        Paid Campaigns
                    </button>
                </div>
                {activeView === 'campaigns' && (
                    <Button onClick={() => setActiveView('create_campaign')}>
                        + Create New Campaign
                    </Button>
                )}
            </div>
        )}
       
        {renderContent()}
    </div>
  );
};

export default PostsAndCampaignsTab;
