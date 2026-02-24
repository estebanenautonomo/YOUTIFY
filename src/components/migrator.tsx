'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { GoogleAccount, YouTubeVideo, TransferResult, TransferStatus } from '@/lib/types';
import { mockPrimaryAccount, mockSecondaryAccount, mockLikedVideos } from '@/lib/mock-data';
import Header from '@/components/header';
import VideoGrid from '@/components/video-grid';
import TransferBar from '@/components/transfer-bar';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, AlertCircle, Loader2 } from 'lucide-react';

const StatusIcon = ({ status }: { status: TransferStatus }) => {
  switch (status) {
    case 'success':
      return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    case 'skipped':
      return <AlertCircle className="h-4 w-4 text-yellow-500" />;
    case 'failed':
      return <XCircle className="h-4 w-4 text-red-500" />;
    default:
      return <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />;
  }
};

export default function Migrator() {
  const [primaryAccount, setPrimaryAccount] = useState<GoogleAccount | null>(null);
  const [secondaryAccount, setSecondaryAccount] = useState<GoogleAccount | null>(null);
  const [isConnecting, setIsConnecting] = useState<'primary' | 'secondary' | null>(null);

  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [isLoadingVideos, setIsLoadingVideos] = useState(false);
  const [selectedVideos, setSelectedVideos] = useState<Set<string>>(new Set());

  const [isTransferring, setIsTransferring] = useState(false);
  const [transferProgress, setTransferProgress] = useState(0);
  const [transferResults, setTransferResults] = useState<TransferResult[]>([]);
  const [showResultDialog, setShowResultDialog] = useState(false);

  const { toast } = useToast();

  const handleConnect = (accountType: 'primary' | 'secondary') => {
    setIsConnecting(accountType);
    setTimeout(() => {
      if (accountType === 'primary') {
        setPrimaryAccount(mockPrimaryAccount);
        toast({ title: 'Primary account connected', description: mockPrimaryAccount.email });
        setIsLoadingVideos(true);
        setTimeout(() => {
          setVideos(mockLikedVideos);
          setIsLoadingVideos(false);
        }, 1000);
      } else {
        setSecondaryAccount(mockSecondaryAccount);
        toast({ title: 'Secondary account connected', description: mockSecondaryAccount.email });
      }
      setIsConnecting(null);
    }, 1500);
  };

  const handleDisconnect = (accountType: 'primary' | 'secondary') => {
    if (accountType === 'primary') {
      setPrimaryAccount(null);
      setVideos([]);
      setSelectedVideos(new Set());
      toast({ title: 'Primary account disconnected' });
    } else {
      setSecondaryAccount(null);
      toast({ title: 'Secondary account disconnected' });
    }
  };
  
  const handleSelectionChange = useCallback((videoId: string) => {
    setSelectedVideos(prev => {
      const newSelection = new Set(prev);
      if (newSelection.has(videoId)) {
        newSelection.delete(videoId);
      } else {
        newSelection.add(videoId);
      }
      return newSelection;
    });
  }, []);

  const handleSelectAll = (select: boolean) => {
    if (select) {
      setSelectedVideos(new Set(videos.map(v => v.id)));
    } else {
      setSelectedVideos(new Set());
    }
  };

  const startTransfer = () => {
    setIsTransferring(true);
    setShowResultDialog(true);
    setTransferResults([]);
    setTransferProgress(0);

    const videosToTransfer = videos.filter(v => selectedVideos.has(v.id));
    
    // Initialize results
    setTransferResults(videosToTransfer.map(video => ({ video, status: 'pending' })));

    let completed = 0;

    videosToTransfer.forEach((video, index) => {
      setTimeout(() => {
        const random = Math.random();
        let status: TransferStatus = 'success';
        let reason: string | undefined;

        if (random < 0.1) {
          status = 'failed';
          reason = 'API limit reached';
        } else if (random < 0.25) {
          status = 'skipped';
          reason = 'Video already liked';
        }

        setTransferResults(prev => prev.map(r => r.video.id === video.id ? { ...r, status, reason } : r));
        
        completed++;
        setTransferProgress((completed / videosToTransfer.length) * 100);

        if (completed === videosToTransfer.length) {
          setIsTransferring(false);
          toast({
            title: 'Transfer Complete',
            description: `${videosToTransfer.length} videos processed.`,
          });
        }
      }, (index + 1) * 700);
    });
  };
  
  const reportSummary = useMemo(() => {
    return transferResults.reduce((acc, result) => {
      acc[result.status] = (acc[result.status] || 0) + 1;
      return acc;
    }, {} as Record<TransferStatus, number>);
  }, [transferResults]);


  return (
    <div className="flex min-h-screen flex-col">
      <Header
        primaryAccount={primaryAccount}
        secondaryAccount={secondaryAccount}
        onPrimaryConnect={() => handleConnect('primary')}
        onSecondaryConnect={() => handleConnect('secondary')}
        onPrimaryDisconnect={() => handleDisconnect('primary')}
        onSecondaryDisconnect={() => handleDisconnect('secondary')}
        isConnecting={isConnecting}
      />
      <div className="flex-grow container mx-auto px-4 md:px-6 py-8">
        <VideoGrid
          videos={videos}
          selectedVideos={selectedVideos}
          onSelectionChange={handleSelectionChange}
          onSelectAll={handleSelectAll}
          isLoading={isLoadingVideos}
          isLoggedIn={!!primaryAccount}
        />
      </div>
      <TransferBar
        selectedCount={selectedVideos.size}
        onTransfer={startTransfer}
        isReady={!!primaryAccount && !!secondaryAccount && selectedVideos.size > 0}
      />
      <Dialog open={showResultDialog} onOpenChange={setShowResultDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{isTransferring ? 'Transfer in Progress...' : 'Transfer Report'}</DialogTitle>
            <DialogDescription>
              {isTransferring 
                ? 'Please wait while your liked videos are being transferred.'
                : `The transfer process has finished. Here is the summary.`
              }
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {isTransferring && <Progress value={transferProgress} className="w-full" />}
            
            {!isTransferring && (
              <div className="flex justify-around p-4 bg-secondary rounded-lg">
                <div className="text-center"><div className="font-bold text-lg">{reportSummary.success || 0}</div><div className="text-sm text-green-600">Successful</div></div>
                <div className="text-center"><div className="font-bold text-lg">{reportSummary.skipped || 0}</div><div className="text-sm text-yellow-600">Skipped</div></div>
                <div className="text-center"><div className="font-bold text-lg">{reportSummary.failed || 0}</div><div className="text-sm text-red-600">Failed</div></div>
                 <div className="text-center"><div className="font-bold text-lg">{reportSummary.pending || 0}</div><div className="text-sm text-muted-foreground">Pending</div></div>
              </div>
            )}

            <ScrollArea className="h-[300px] border rounded-md p-2">
              <div className="space-y-2">
                {transferResults.map(({video, status, reason}) => (
                  <div key={video.id} className="flex items-center justify-between text-sm p-2 rounded-md bg-background hover:bg-secondary/50">
                    <div className="flex items-center gap-3 w-full max-w-[90%]">
                      <StatusIcon status={status} />
                      <span className="truncate">{video.title}</span>
                    </div>
                    {reason && <Badge variant="outline" className='text-xs'>{reason}</Badge>}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowResultDialog(false)} disabled={isTransferring}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
