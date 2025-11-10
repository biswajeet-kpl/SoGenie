import React from 'react';
import type { Post } from '../types';
import Card from './common/Card';
import PlatformIcon from './PlatformIcon';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <Card className="flex space-x-4 p-4">
      <div className="flex-shrink-0">
        <img
          className="h-24 w-24 rounded-lg object-cover"
          src={post.imageUrl}
          alt="Social media post visual"
        />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center space-x-2">
              {post.platformIds.map(id => (
                <PlatformIcon key={id} platformId={id} className="w-5 h-5 text-neutral-500" />
              ))}
            </div>
            <p className="mt-2 text-sm text-neutral-700">{post.content}</p>
          </div>
          <span className="text-xs text-neutral-500 whitespace-nowrap">{post.timestamp}</span>
        </div>
      </div>
    </Card>
  );
};

export default PostCard;
