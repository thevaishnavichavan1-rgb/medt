'use client';

import type { ReactNode } from 'react';
import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Dose, Prescription } from '@/lib/types';
import { useAppState } from '@/context/app-state-provider';
import MedicationSchedule from '@/components/dashboard/medication-schedule';
import DailySummary from '@/components/dashboard/daily-summary';
import { Loader2 } from 'lucide-react';

interface GroupedDoses {
  [key: string]: Dose[];
}

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
};

// In a real app, this would come from the signed-in user's context
const CURRENT_PATIENT_PHONE = '+15551234567';

export default function DashboardClient() {
  const { prescriptions, loading } = useAppState();
  const [doses, setDoses] = useState<Dose[]>([]);
  const [greeting, setGreeting] = useState('');

  const patientPrescriptions = useMemo(() => {
    return prescriptions.filter(p => p.patientPhoneNumber === CURRENT_PATIENT_PHONE);
  }, [prescriptions]);
  
  useEffect(() => {
    setGreeting(getGreeting());
  }, []);

  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dailyDoses: Dose[] = [];

    patientPrescriptions.forEach((p: Prescription) => {
      // Dates from firestore might be strings, ensure they are Date objects
      const startDate = new Date(p.startDate);
      const endDate = new Date(p.endDate);
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(0, 0, 0, 0);

      if (today >= startDate && today <= endDate) {
        p.times.forEach((time, index) => {
          dailyDoses.push({
            id: `${p.id}-${time}-${index}`,
            prescription: p,
            scheduledTime: time,
            status: 'pending',
          });
        });
      }
    });

    dailyDoses.sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));
    setDoses(dailyDoses);
  }, [patientPrescriptions]);

  const handleStatusChange = useCallback((doseId: string, status: 'taken' | 'missed') => {
    setDoses((currentDoses) =>
      currentDoses.map((dose) =>
        dose.id === doseId ? { ...dose, status } : dose
      )
    );
  }, []);

  const groupedDoses = useMemo(() => {
    return doses.reduce((acc: GroupedDoses, dose) => {
      const hour = parseInt(dose.scheduledTime.split(':')[0], 10);
      let group: string;
      if (hour < 12) group = 'Morning';
      else if (hour < 17) group = 'Afternoon';
      else group = 'Evening';

      if (!acc[group]) acc[group] = [];
      acc[group].push(dose);
      return acc;
    }, {});
  }, [doses]);
  
  const doseTimeGroups: [string, ReactNode][] = [
    ['Morning', '☀️'],
    ['Afternoon', '☀️'],
    ['Evening', '🌙'],
  ];

  if (loading) {
      return (
          <div className="flex h-screen items-center justify-center">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
      )
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-accent sm:text-4xl">
          {greeting}, User
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Here is your medication plan for today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">
        <div className="space-y-8 lg:col-span-2">
          {Object.keys(groupedDoses).length > 0 ? (
            doseTimeGroups.map(([group, icon]) => (
                groupedDoses[group] && (
                    <MedicationSchedule
                        key={group}
                        title={group}
                        icon={icon}
                        doses={groupedDoses[group]}
                        onStatusChange={handleStatusChange}
                    />
                )
            ))
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-12 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto h-12 w-12 text-muted-foreground"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
                <h3 className="mt-4 text-lg font-semibold">All Clear!</h3>
                <p className="mt-1 text-sm text-muted-foreground">You have no medications scheduled for today.</p>
            </div>
          )}
        </div>

        <div className="sticky top-24 space-y-8">
          <DailySummary doses={doses} />
        </div>
      </div>
    </div>
  );
}
