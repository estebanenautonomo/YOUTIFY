'use client';

import type { GoogleAccount } from '@/lib/types';
import { AppLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LogIn, LogOut, User } from 'lucide-react';

interface AuthButtonProps {
  account: GoogleAccount | null;
  onConnect: () => void;
  onDisconnect: () => void;
  label: string;
  isLoading: boolean;
}

function AuthButton({ account, onConnect, onDisconnect, label, isLoading }: AuthButtonProps) {
  if (account) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={account.avatarUrl} alt={account.name} />
              <AvatarFallback>{account.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="truncate max-w-[100px] hidden sm:inline">{account.name}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{account.email}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onDisconnect}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Disconnect</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Button onClick={onConnect} disabled={isLoading}>
      <LogIn className="mr-2 h-4 w-4" />
      {label}
    </Button>
  );
}

interface HeaderProps {
  primaryAccount: GoogleAccount | null;
  secondaryAccount: GoogleAccount | null;
  onPrimaryConnect: () => void;
  onSecondaryConnect: () => void;
  onPrimaryDisconnect: () => void;
  onSecondaryDisconnect: () => void;
  isConnecting: 'primary' | 'secondary' | null;
}

export default function Header({
  primaryAccount,
  secondaryAccount,
  onPrimaryConnect,
  onSecondaryConnect,
  onPrimaryDisconnect,
  onSecondaryDisconnect,
  isConnecting,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <AppLogo className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold tracking-tight">YouTube Favorites Migrator</h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <AuthButton
            account={primaryAccount}
            onConnect={onPrimaryConnect}
            onDisconnect={onPrimaryDisconnect}
            label="Connect Source"
            isLoading={isConnecting === 'primary'}
          />
          <AuthButton
            account={secondaryAccount}
            onConnect={onSecondaryConnect}
            onDisconnect={onSecondaryDisconnect}
            label="Connect Target"
            isLoading={isConnecting === 'secondary'}
          />
        </div>
      </div>
    </header>
  );
}
