import React, { useState } from 'react';
import type { BusinessProfile, Platform, LinkedAccountsState } from '../../types';
import BusinessProfileForm from '../BusinessProfileForm';
import LinkedAccounts from '../LinkedAccounts';
import Card from '../common/Card';
import Button from '../common/Button';

interface ProfileTabProps {
  profile: BusinessProfile;
  onProfileChange: (newProfile: BusinessProfile) => void;
  linkedAccounts: LinkedAccountsState;
  onStartLinkPlatform: (platform: Platform) => void;
  onUnlinkPlatform: (platformId: string) => void;
}

const ProfileTab: React.FC<ProfileTabProps> = ({
  profile,
  onProfileChange,
  linkedAccounts,
  onStartLinkPlatform,
  onUnlinkPlatform
}) => {
  const [editedProfile, setEditedProfile] = useState<BusinessProfile>(profile);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    onProfileChange(editedProfile);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000); // Hide message after 2s
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-neutral-800">Profile & Settings</h2>
        <p className="text-neutral-600 mt-1">Manage your business information and connected accounts.</p>
      </div>

      <Card>
        <div className="p-8">
          <h3 className="text-xl font-bold text-neutral-800 mb-6">Business Profile</h3>
          <BusinessProfileForm
            profile={editedProfile}
            onProfileChange={setEditedProfile}
          />
          <div className="mt-8 text-right flex justify-end items-center space-x-4">
            {isSaved && <p className="text-sm text-green-600">Profile saved successfully!</p>}
            <Button onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </div>
      </Card>
      
      <LinkedAccounts
        linkedAccounts={linkedAccounts}
        onStartLinkPlatform={onStartLinkPlatform}
        onUnlinkPlatform={onUnlinkPlatform}
      />
    </div>
  );
};

export default ProfileTab;
