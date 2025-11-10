import React from 'react';
import { TabID } from '../constants';
import GenieIcon from './GenieIcon';

interface TabNavigationProps {
  activeTab: TabID;
  setActiveTab: (tab: TabID) => void;
}

const NavButton: React.FC<{
  label: string;
  tab: TabID;
  activeTab: TabID;
  onClick: (tab: TabID) => void;
}> = ({ label, tab, activeTab, onClick }) => (
  <button
    onClick={() => onClick(tab)}
    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
      activeTab === tab
        ? 'bg-primary text-white'
        : 'text-neutral-600 hover:bg-neutral-200'
    }`}
  >
    {label}
  </button>
);

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, setActiveTab }) => {
    
  const tabs: { id: TabID; label: string }[] = [
    { id: TabID.Dashboard, label: 'Dashboard' },
    { id: TabID.PostsAndCampaigns, label: 'Posts & Campaigns' },
    { id: TabID.Profile, label: 'Profile' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <GenieIcon className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-neutral-800">
              So<span className="text-primary">Genie</span>
            </h1>
          </div>
          <nav className="flex items-center space-x-2">
             {tabs.map(({ id, label }) => (
                <NavButton
                    key={id}
                    label={label}
                    tab={id}
                    activeTab={activeTab}
                    onClick={setActiveTab}
                />
             ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default TabNavigation;