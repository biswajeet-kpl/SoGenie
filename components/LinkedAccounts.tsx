import React from 'react';
import { PLATFORMS } from '../constants';
import Card from './common/Card';
import Button from './common/Button';
import type { LinkedAccountsState, Platform } from '../types';

interface LinkedAccountsProps {
    linkedAccounts: LinkedAccountsState;
    onStartLinkPlatform: (platform: Platform) => void;
    onUnlinkPlatform: (platformId: string) => void;
}

const LinkedAccounts: React.FC<LinkedAccountsProps> = ({
    linkedAccounts,
    onStartLinkPlatform,
    onUnlinkPlatform
}) => {
    const allPlatforms = Object.values(PLATFORMS);

    return (
        <Card>
            <div className="p-6">
                <h3 className="text-lg font-semibold text-neutral-800 mb-4">Linked Accounts</h3>
                <div className="space-y-3">
                    {allPlatforms.map(platform => {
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
                                            <p className="text-xs text-neutral-500 truncate" title={linkedAccount.profileName}>{linkedAccount.profileName}</p>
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
                                        className="px-4 py-1 text-sm bg-secondary hover:bg-orange-600 focus:ring-secondary"
                                    >
                                        Connect
                                    </Button>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </Card>
    );
};

export default LinkedAccounts;
