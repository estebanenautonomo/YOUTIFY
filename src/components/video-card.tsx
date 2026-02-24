'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import type { YouTubeVideo } from '@/lib/types';
import { getCategories } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"


interface VideoCardProps {
  video: YouTubeVideo;
  isSelected: boolean;
  onSelectionChange: (videoId: string) => void;
}

export default function VideoCard({ video, isSelected, onSelectionChange }: VideoCardProps) {
  const [isCategorizing, setIsCategorizing] = useState(false);
  const [categories, setCategories] = useState<string[] | null>(null);
  const { toast } = useToast();

  const handleGetCategories = async () => {
    setIsCategorizing(true);
    setCategories(null);
    const result = await getCategories(video.title, video.description);
    if (result.success && result.categories) {
      setCategories(result.categories);
    } else {
      toast({
        variant: 'destructive',
        title: 'AI Categorization Failed',
        description: result.error || 'Could not suggest categories for this video.',
      });
    }
    setIsCategorizing(false);
  };
  
  const publishedDate = useMemo(() => {
    try {
      return formatDistanceToNow(new Date(video.publishedAt), { addSuffix: true });
    } catch (error) {
      return 'a while ago';
    }
  }, [video.publishedAt]);

  return (
    <Card
      className={cn(
        'overflow-hidden transition-all duration-200 relative group',
        isSelected ? 'ring-2 ring-primary' : 'ring-0'
      )}
    >
      <div className="absolute top-2 right-2 z-10">
        <Checkbox
          checked={isSelected}
          onCheckedChange={() => onSelectionChange(video.id)}
          aria-label={`Select video ${video.title}`}
          className="h-6 w-6 bg-background/50 backdrop-blur-sm border-white/50 data-[state=checked]:bg-primary data-[state=checked]:border-primary-foreground"
        />
      </div>
      <CardContent className="p-0">
        <div className="aspect-video relative overflow-hidden">
          <Image
            src={video.thumbnailUrl}
            alt={`Thumbnail for ${video.title}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint="video thumbnail"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <div className="p-4 space-y-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <h3 className="font-semibold text-base leading-tight truncate" title={video.title}>
                  {video.title}
                </h3>
              </TooltipTrigger>
              <TooltipContent>
                <p>{video.title}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <div className="text-sm text-muted-foreground flex items-center justify-between">
            <span className="truncate">{video.channelTitle}</span>
            <span className='flex-shrink-0 ml-2'>{publishedDate}</span>
          </div>

          <div className="pt-2 space-y-2">
            {categories && (
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Badge key={cat} variant="secondary">
                    {cat}
                  </Badge>
                ))}
              </div>
            )}
            
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={handleGetCategories}
              disabled={isCategorizing}
            >
              {isCategorizing ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4 text-accent" />
              )}
              {isCategorizing ? 'Analyzing...' : (categories ? 'Re-categorize with AI' : 'Categorize with AI')}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
