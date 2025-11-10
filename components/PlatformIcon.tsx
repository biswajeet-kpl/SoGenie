
import React from 'react';
import { PLATFORMS } from '../constants';

interface PlatformIconProps {
  platformId: string;
  className?: string;
}

const PlatformIcon: React.FC<PlatformIconProps> = ({ platformId, className }) => {
  const platform = PLATFORMS[platformId];
  if (!platform) {
    return null;
  }
  const { Icon } = platform;
  return <Icon className={className} />;
};

export default PlatformIcon;
