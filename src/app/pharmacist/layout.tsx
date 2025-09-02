import type { ReactNode } from 'react';
import { PharmacistHeader } from '@/components/pharmacist/header';

export default function PharmacistLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <PharmacistHeader />
      <main className="flex flex-1 flex-col bg-background/95">
        {children}
      </main>
    </div>
  );
}
