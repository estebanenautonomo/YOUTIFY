'use client';

import type { YouTubeVideo } from '@/lib/types';
import VideoCard from '@/components/video-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { FileQuestion, WifiOff, Youtube } from 'lucide-react';

interface VideoGridProps {
  videos: YouTubeVideo[];
  selectedVideos: Set<string>;
  onSelectionChange: (videoId: string) => void;
  onSelectAll: (select: boolean) => void;
  isLoading: boolean;
  isLoggedIn: boolean;
}

const EmptyState = ({
  icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) => {
  const Icon = icon;
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-96">
      <Icon className="h-16 w-16 text-muted-foreground mb-4" />
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

export default function VideoGrid({
  videos,
  selectedVideos,
  onSelectionChange,
  onSelectAll,
  isLoading,
  isLoggedIn,
}: VideoGridProps) {
  const allSelected = videos.length > 0 && selectedVideos.size === videos.length;
  const isIndeterminate = selectedVideos.size > 0 && selectedVideos.size < videos.length;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-[150px] w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  if (!isLoggedIn) {
    return <EmptyState icon={Youtube} title="Connect your account" description="Connect your source Google Account to see your liked videos here." />;
  }

  if (videos.length === 0) {
    return <EmptyState icon={FileQuestion} title="No liked videos found" description="We couldn't find any liked videos in the connected account." />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Your Liked Videos</h2>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="select-all"
            checked={allSelected}
            onCheckedChange={(checked) => onSelectAll(Boolean(checked))}
            aria-label="Select all videos"
          />
          <label htmlFor="select-all" className="text-sm font-medium">
            Select All
          </label>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-24">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            isSelected={selectedVideos.has(video.id)}
            onSelectionChange={onSelectionChange}
          />
        ))}
      </div>
    </div>
  );
}
