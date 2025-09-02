'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Prescription } from '@/lib/types';
import { prescriptions as mockPrescriptions } from '@/lib/mock-data';

interface AppState {
  prescriptions: Prescription[];
  setPrescriptions: React.Dispatch<React.SetStateAction<Prescription[]>>;
}

const AppStateContext = createContext<AppState | undefined>(undefined);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions);

  const value = {
    prescriptions,
    setPrescriptions,
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}
