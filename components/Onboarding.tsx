import React, { useState } from 'react';
import type { BusinessProfile, Platform, LinkedAccountsState } from '../types';
import { getPlatformRecommendations } from '../services/geminiService';
import { MARKETING_OBJECTIVES } from '../constants';
import Card from './common/Card';
import Button from './common/Button';
import BusinessProfileForm from './BusinessProfileForm';

interface OnboardingProps {
  onOnboardingComplete: (profile: BusinessProfile) => void;
  linkedAccounts: LinkedAccountsState;
  onStartLinkPlatform: (platform: Platform) => void;
  onUnlinkPlatform: (platformId: string) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ 
    onOnboardingComplete, 
    linkedAccounts, 
    onStartLinkPlatform, 
    onUnlinkPlatform 
}) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<BusinessProfile>({
    name: '',
    description: '',
    objective: MARKETING_OBJECTIVES[0],
    budget: 100,
  });
  const [recommendedPlatforms, setRecommendedPlatforms] = useState<Platform[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const platforms = await getPlatformRecommendations(profile);
      setRecommendedPlatforms(platforms);
      setStep(2);
    } catch (err) {
      setError((err as Error).message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinish = () => {
    onOnboardingComplete(profile);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {step === 1 && (
        <Card>
          <div className="p-8">
            <h2 className="text-2xl font-bold text-neutral-800 mb-2">Welcome to SoGenie!</h2>
            <p className="text-neutral-600 mb-6">Let's get started by telling us about your business.</p>
            <BusinessProfileForm 
                profile={profile}
                onProfileChange={setProfile}
            />
             {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
            <div className="mt-8 text-right">
              <Button onClick={handleAnalyze} isLoading={isLoading} disabled={isLoading || !profile.name || !profile.description}>
                {isLoading ? 'Analyzing...' : 'Get Recommendations'}
              </Button>
            </div>
          </div>
        </Card>
      )}

      {step === 2 && (
        <Card>
            <div className="p-8">
                <h2 className="text-2xl font-bold text-neutral-800 mb-2">Platform Recommendations</h2>
                <p className="text-neutral-600 mb-6">Based on your business, here are the social media platforms we recommend focusing on.</p>

                <div className="space-y-4">
                    {recommendedPlatforms.map(platform => (
                        <div key={platform.id} className="p-4 bg-neutral-100 rounded-lg flex items-start space-x-4">
                            <div className="flex-shrink-0 text-primary">
                                <platform.Icon className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-neutral-800">{platform.name}</h3>
                                <p className="text-neutral-600">{platform.rationale}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex justify-between items-center">
                    <button onClick={() => setStep(1)} className="text-sm font-medium text-neutral-600 hover:text-neutral-900">
                        Back
                    </button>
                    <Button onClick={() => setStep(3)}>
                        Next: Link Accounts
                    </Button>
                </div>
            </div>
        </Card>
      )}

      {step === 3 && (
        <Card>
            <div className="p-8">
                <h2 className="text-2xl font-bold text-neutral-800 mb-2">Connect Your Accounts</h2>
                <p className="text-neutral-600 mb-6">
                    Connect the recommended accounts to let SoGenie post on your behalf. You can skip this and do it later in the Profile tab.
                </p>

                <div className="space-y-3">
                    {recommendedPlatforms.map(platform => {
                        const linkedAccount = linkedAccounts[platform.id];
                        const isConnected = !!linkedAccount;

                        return (
                            <div key={platform.id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                                <div className="flex items-center space-x-3">
                                    <platform.Icon className="w-6 h-6 text-neutral-700" />
                                    <div className="flex flex-col">
                                      <span className="font-medium text-neutral-800">{platform.name}</span>
                                      {isConnected && (
                                          <span className="text-xs text-neutral-500">{linkedAccount.profileHandle}</span>
                                      )}
                                    </div>
                                </div>
                                {isConnected ? (
                                     <div className="flex items-center space-x-3">
                                        <div className="text-right">
                                            <span className="text-sm font-medium text-green-600">Connected</span>
                                        </div>
                                        <button
                                            onClick={() => onUnlinkPlatform(platform.id)}
                                            className="text-sm font-semibold text-neutral-500 hover:text-red-600 transition-colors"
                                            aria-label={`Disconnect ${platform.name}`}
                                        >
                                            Disconnect
                                        </button>
                                     </div>
                                ) : (
                                    <Button
                                        onClick={() => onStartLinkPlatform(platform)}
                                        className="px-4 py-1 text-sm bg-secondary hover:bg-pink-600 focus:ring-secondary"
                                    >
                                        Connect
                                    </Button>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="mt-8 flex justify-between items-center">
                    <button onClick={() => setStep(2)} className="text-sm font-medium text-neutral-600 hover:text-neutral-900">
                        Back
                    </button>
                    <Button onClick={handleFinish}>
                        Finish Setup
                    </Button>
                </div>
            </div>
        </Card>
      )}
    </div>
  );
};

export default Onboarding;