import { Youtube, ArrowRightLeft, type LucideProps } from 'lucide-react';

export function AppLogo(props: LucideProps) {
  return (
    <div className="relative" {...props}>
      <Youtube className="h-full w-full" />
      <ArrowRightLeft className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-background p-0.5 text-accent" />
    </div>
  );
}
