import React, { useState } from 'react';
import type { BusinessProfile, Campaign } from '../types';
import { MARKETING_OBJECTIVES } from '../constants';
import { designCampaign } from '../services/geminiService';
import Card from './common/Card';
import Button from './common/Button';
import Input from './common/Input';

interface CampaignCreatorProps {
  profile: BusinessProfile;
  onAddCampaign: (campaign: Campaign) => void;
  onCancel: () => void;
}

const CampaignCreator: React.FC<CampaignCreatorProps> = ({ profile, onAddCampaign, onCancel }) => {
  const [campaignInfo, setCampaignInfo] = useState({
    name: "Summer Sale",
    objective: MARKETING_OBJECTIVES[2],
    budget: 200,
  });
  const [generatedCampaign, setGeneratedCampaign] = useState<Campaign | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCampaignInfo(prev => ({ ...prev, [name]: name === 'budget' ? parseFloat(value) : value }));
  };

  const handleDesignCampaign = async () => {
    setIsLoading(true);
    try {
      const result = await designCampaign(profile, {
          ...campaignInfo, 
          platforms: [], // Platforms will be decided by AI
          startDate: new Date().toISOString().split('T')[0],
          endDate: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString().split('T')[0]
      });
      setGeneratedCampaign(result);
    } catch (error) {
      alert((error as Error).message || "An unknown error occurred while designing the campaign.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleLaunch = () => {
    if (generatedCampaign) {
      onAddCampaign(generatedCampaign);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
       <div className="flex justify-start">
            <button onClick={onCancel} className="text-sm font-medium text-neutral-600 hover:text-neutral-900 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Posts
            </button>
        </div>
      <Card>
        <div className="p-8">
          <h2 className="text-2xl font-bold text-neutral-800 mb-2">Create a New Campaign</h2>
          <p className="text-neutral-600 mb-6">Define your goal, and let our AI design an optimized campaign for you.</p>

          <div className="space-y-6">
            <Input
              label="Campaign Name"
              name="name"
              value={campaignInfo.name}
              onChange={handleInputChange}
              placeholder="e.g., Holiday Special"
            />
            <div>
              <label htmlFor="objective" className="block text-sm font-medium text-neutral-700 mb-1">Campaign Objective</label>
              <select
                id="objective"
                name="objective"
                value={campaignInfo.objective}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              >
                {MARKETING_OBJECTIVES.map(obj => <option key={obj} value={obj}>{obj}</option>)}
              </select>
            </div>
            <Input
              label="Campaign Budget (USD)"
              name="budget"
              type="number"
              value={campaignInfo.budget.toString()}
              onChange={handleInputChange}
              placeholder="e.g., 300"
            />
          </div>

          <div className="mt-8 text-right">
            <Button onClick={handleDesignCampaign} isLoading={isLoading} disabled={isLoading}>
              {isLoading ? 'Designing...' : '✨ Design My Campaign'}
            </Button>
          </div>
        </div>
      </Card>

      {generatedCampaign && (
        <Card>
          <div className="p-8">
            <h3 className="text-xl font-bold text-neutral-800 mb-4">Your AI-Generated Campaign Plan</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-neutral-700">Ad Copy</h4>
                <p className="p-3 bg-neutral-100 rounded-md text-neutral-600 italic">"{generatedCampaign.adCopy}"</p>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-700">Target Audience</h4>
                <p className="p-3 bg-neutral-100 rounded-md text-neutral-600">{generatedCampaign.targetAudience}</p>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-700">Recommended Platforms & Budget Split</h4>
                <div className="p-3 bg-neutral-100 rounded-md text-neutral-600">
                    <ul className="list-disc list-inside">
                        {generatedCampaign.platforms.map(p => <li key={p} className="capitalize">{p}</li>)}
                    </ul>
                    <p className="mt-2 text-sm">Budget will be optimally distributed across these platforms.</p>
                </div>
              </div>
            </div>
            <div className="mt-8 text-right">
                <Button onClick={handleLaunch}>
                    Launch Campaign
                </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default CampaignCreator;