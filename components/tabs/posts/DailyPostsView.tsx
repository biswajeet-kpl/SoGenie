import React, { useState } from 'react';
import type { BusinessProfile, Post } from '../../../types';
import { generatePost as generateNewPost } from '../../../services/geminiService';
import Card from '../../common/Card';
import Button from '../../common/Button';
import PostCard from '../../PostCard';
import Insights from '../../Insights';
import TimeSeriesChart from '../../charts/TimeSeriesChart';
import { getMockPostPerformance, getMockPlatformPerformanceData, getMockTimeSeriesData } from '../../../services/mockDataService';
import DateRangePicker from '../../DateRangePicker';


interface DailyPostsViewProps {
  profile: BusinessProfile;
  posts: Post[];
  onAddPost: (post: Post) => void;
}

const DailyPostsView: React.FC<DailyPostsViewProps> = ({ profile, posts, onAddPost }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [timeRange, setTimeRange] = useState(30);
    const timeSeriesData = getMockTimeSeriesData(timeRange, ['Instagram', 'Facebook', 'YouTube', 'X']);
    
    const generatePost = async () => {
        setIsGenerating(true);
        try {
            const newPostData = await generateNewPost(profile);
            const newPost: Post = {
                ...newPostData,
                id: `post-${Date.now()}`,
                timestamp: 'Just now',
            };
            onAddPost(newPost);
        } catch (error) {
            alert((error as Error).message || "An unknown error occurred while generating the post.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <Card>
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-neutral-800">Your Posts</h3>
                             <Button onClick={generatePost} isLoading={isGenerating} disabled={isGenerating}>
                                {isGenerating ? 'Generating...' : '✨ Generate New Post'}
                            </Button>
                        </div>
                        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                            {posts.length === 0 ? (
                                <div className="text-center p-10 border-2 border-dashed border-neutral-200 rounded-lg">
                                    <h4 className="text-lg font-semibold text-neutral-700">No posts yet!</h4>
                                    <p className="text-neutral-500 mt-2">Click the "Generate New Post" button to create your first social media post with AI.</p>
                                </div>
                            ) : (
                                posts.map(post => <PostCard key={post.id} post={post} />)
                            )}
                        </div>
                    </div>
                </Card>
            </div>
            <div className="space-y-8">
                 <Card>
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                             <h3 className="text-lg font-semibold text-neutral-800">Organic Performance</h3>
                             <DateRangePicker onRangeChange={setTimeRange} />
                        </div>
                        <div className="h-80">
                            <TimeSeriesChart data={timeSeriesData} />
                        </div>
                    </div>
                </Card>
                <Insights title="Organic Post Performance" postData={getMockPostPerformance(posts, timeRange)} platformData={getMockPlatformPerformanceData('free', timeRange, posts.map(p=>p.platformIds).flat())} />
            </div>
        </div>
    );
};

export default DailyPostsView;