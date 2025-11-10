import React from 'react';
import type { BusinessProfile } from '../types';
import { MARKETING_OBJECTIVES } from '../constants';
import Input from './common/Input';
import Textarea from './common/Textarea';

interface BusinessProfileFormProps {
    profile: BusinessProfile;
    onProfileChange: (newProfile: BusinessProfile) => void;
}

const BusinessProfileForm: React.FC<BusinessProfileFormProps> = ({ profile, onProfileChange }) => {

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onProfileChange({ ...profile, [name]: name === 'budget' ? parseFloat(value) : value });
    };

    return (
        <div className="space-y-6">
            <Input
              label="Business Name"
              name="name"
              value={profile.name}
              onChange={handleInputChange}
              placeholder="e.g., Artisan Bakes"
            />
            <Textarea
              label="Business Description"
              name="description"
              value={profile.description}
              onChange={handleInputChange}
              rows={4}
              placeholder="Describe what your business does, who your customers are, and what makes you unique."
            />
            <div>
              <label htmlFor="objective" className="block text-sm font-medium text-neutral-700 mb-1">Primary Marketing Objective</label>
              <select
                id="objective"
                name="objective"
                value={profile.objective}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              >
                {MARKETING_OBJECTIVES.map(obj => <option key={obj} value={obj}>{obj}</option>)}
              </select>
            </div>
            <Input
              label="Monthly Marketing Budget (USD)"
              name="budget"
              type="number"
              value={profile.budget.toString()}
              onChange={handleInputChange}
              placeholder="e.g., 500"
            />
        </div>
    );
};

export default BusinessProfileForm;