'use client';
import { useState } from 'react';
import type { Prescription } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { EditPrescriptionDialog } from './edit-prescription-dialog';

export default function PharmacistDashboardClient({ initialPrescriptions }: { initialPrescriptions: Prescription[] }) {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(initialPrescriptions);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const handleUpdate = (updatedPrescription: Prescription) => {
    setPrescriptions(prev => prev.map(p => p.id === updatedPrescription.id ? updatedPrescription : p));
    setSelectedPrescription(null);
  };
  
  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-accent sm:text-4xl">
          Patient Prescriptions
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          View and manage patient prescriptions.
        </p>
      </div>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Medication</TableHead>
              <TableHead>Condition</TableHead>
              <TableHead>Dosage</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {prescriptions.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.patientPhoneNumber}</TableCell>
                <TableCell className="font-medium">{p.medicationName}</TableCell>
                <TableCell>{p.condition}</TableCell>
                <TableCell>{p.dosage}</TableCell>
                <TableCell>
                  <Button variant="outline" size="sm" onClick={() => setSelectedPrescription(p)}>
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {selectedPrescription && (
        <EditPrescriptionDialog
          prescription={selectedPrescription}
          onUpdate={handleUpdate}
          onOpenChange={(open) => !open && setSelectedPrescription(null)}
        />
      )}
    </div>
  );
}
