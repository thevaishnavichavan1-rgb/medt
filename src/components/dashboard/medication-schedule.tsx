import type { ReactNode } from 'react';
import type { Dose } from '@/lib/types';
import MedicationCard from './medication-card';

interface MedicationScheduleProps {
  title: string;
  icon: ReactNode;
  doses: Dose[];
  onStatusChange: (doseId: string, status: 'taken' | 'missed') => void;
}

export default function MedicationSchedule({ title, icon, doses, onStatusChange }: MedicationScheduleProps) {
  return (
    <section>
      <h2 className="mb-4 flex items-center gap-3 text-xl font-bold">
        <span className="text-2xl">{icon}</span>
        {title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {doses.map((dose) => (
          <MedicationCard key={dose.id} dose={dose} onStatusChange={onStatusChange} />
        ))}
      </div>
    </section>
  );
}
