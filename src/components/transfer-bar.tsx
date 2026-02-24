'use client';

import { Button } from '@/components/ui/button';
import { ArrowRightLeft } from 'lucide-react';

interface TransferBarProps {
  selectedCount: number;
  onTransfer: () => void;
  isReady: boolean;
}

export default function TransferBar({ selectedCount, onTransfer, isReady }: TransferBarProps) {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="sticky bottom-0 z-30 w-full bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between gap-4 px-4 md:px-6">
        <div className="font-medium">
          <span className="text-primary">{selectedCount}</span> video{selectedCount > 1 ? 's' : ''} selected
        </div>
        <Button size="lg" onClick={onTransfer} disabled={!isReady}>
          <ArrowRightLeft className="mr-2 h-5 w-5" />
          Transfer {selectedCount} video{selectedCount > 1 ? 's' : ''}
        </Button>
      </div>
    </div>
  );
}
