import { Clapperboard } from 'lucide-react';

export const Logo = () => (
  <div className="flex items-center gap-2">
    <Clapperboard className="h-8 w-8 text-accent" />
    <h1 className="text-xl font-bold text-white">CineVault</h1>
  </div>
);
