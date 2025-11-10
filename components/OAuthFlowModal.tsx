import React, { useState, useEffect } from 'react';
import type { Platform } from '../types';
import Modal from './common/Modal';
import Button from './common/Button';

// Mock data for profiles/pages
const MOCK_PROFILES: { [key: string]: { name: string; handle: string }[] } = {
  facebook: [
    { name: 'Clay & Co. Page', handle: 'clayandco' },
    { name: 'John Doe (Personal)', handle: 'johndoe' },
  ],
  instagram: [
    { name: 'Clay & Co. Pottery', handle: '@clayandco_art' },
    { name: 'John D. Creates', handle: '@johndcreates' },
  ],
  x: [
    { name: 'ClayAndCo', handle: '@ClayAndCo' },
    { name: 'John Doe', handle: '@johndoe_real' },
  ],
  youtube: [
    { name: 'Clay & Co. Tutorials', handle: 'ClayCo' },
    { name: 'My Personal Channel', handle: 'user-jd123' },
  ],
  whatsapp: [
    { name: 'Business Account', handle: '+1 (555) 123-4567' },
  ],
};

interface OAuthFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: Platform | null;
  onComplete: (platformId: string, profile: { name: string; handle: string }) => void;
}

type OAuthStep = 'initial' | 'redirecting' | 'selectingProfile' | 'completing';

const OAuthFlowModal: React.FC<OAuthFlowModalProps> = ({ isOpen, onClose, platform, onComplete }) => {
  const [step, setStep] = useState<OAuthStep>('initial');
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  // Reset state when modal is closed or platform changes
  useEffect(() => {
    if (isOpen) {
      setStep('initial');
      setSelectedProfile(null);
    }
  }, [isOpen, platform]);

  if (!platform) return null;

  const handleStartFlow = () => {
    setStep('redirecting');
    setTimeout(() => setStep('selectingProfile'), 2000);
  };

  const handleConfirmSelection = () => {
    if (!selectedProfile) return;
    setStep('completing');
    const profileData = MOCK_PROFILES[platform.id].find(p => p.handle === selectedProfile);
    if (profileData) {
      setTimeout(() => {
        onComplete(platform.id, profileData);
        onClose(); // Close modal on success
      }, 1500);
    }
  };

  const profilesForPlatform = MOCK_PROFILES[platform.id] || [];

  const renderContent = () => {
    switch (step) {
      case 'initial':
        return (
          <>
            <p className="text-neutral-600 mb-6">
              To connect your {platform.name} account, we'll redirect you to their site to authorize SoGenie.
            </p>
            <Button onClick={handleStartFlow} className="w-full">
              Continue to {platform.name}
            </Button>
          </>
        );
      case 'redirecting':
        return (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-neutral-600">Redirecting to {platform.name}...</p>
          </div>
        );
      case 'selectingProfile':
        return (
          <>
            <p className="text-neutral-600 mb-4">Choose which profile you'd like to connect.</p>
            <div className="space-y-3">
              {profilesForPlatform.map(profile => (
                <label key={profile.handle} className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${selectedProfile === profile.handle ? 'border-primary bg-primary-light' : 'border-neutral-300'}`}>
                  <input
                    type="radio"
                    name="profile"
                    value={profile.handle}
                    checked={selectedProfile === profile.handle}
                    onChange={(e) => setSelectedProfile(e.target.value)}
                    className="h-4 w-4 text-primary focus:ring-primary border-neutral-300"
                  />
                  <span className="ml-3 flex flex-col">
                    <span className="font-semibold text-neutral-800">{profile.name}</span>
                    <span className="text-sm text-neutral-500">{profile.handle}</span>
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-6 text-right">
              <Button onClick={handleConfirmSelection} disabled={!selectedProfile}>
                Confirm Selection
              </Button>
            </div>
          </>
        );
      case 'completing':
        return (
            <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-neutral-600">Finalizing connection...</p>
            </div>
        );
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Connect to ${platform.name}`}>
      {renderContent()}
    </Modal>
  );
};

export default OAuthFlowModal;