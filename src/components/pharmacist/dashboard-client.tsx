'use client';
import { useState, useMemo } from 'react';
import type { Prescription } from '@/lib/types';
import { useAppState } from '@/context/app-state-provider';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from '../ui/button';
import { EditPrescriptionDialog } from './edit-prescription-dialog';
import { PlusCircle, Search, Trash2, Loader2 } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

export default function PharmacistDashboardClient() {
  const { prescriptions, addPrescription, updatePrescription, deletePrescription: deletePrescriptionFromState, loading } = useAppState();
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [patientFilter, setPatientFilter] = useState('');
  const { toast } = useToast();

  const handleUpdate = async (updatedPrescription: Prescription) => {
    await updatePrescription(updatedPrescription);
    setSelectedPrescription(null);
    toast({ title: 'Success', description: 'Prescription updated.' });
  };

  const handleAdd = async (newPrescription: Omit<Prescription, 'id'>) => {
    await addPrescription(newPrescription);
    setIsAddDialogOpen(false);
    toast({ title: 'Success', description: 'Prescription added.' });
  }

  const handleDelete = async (id: string) => {
    try {
      await deletePrescriptionFromState(id);
      toast({ title: 'Success', description: 'Prescription deleted.' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to delete prescription.' });
    }
  }

  const filteredPrescriptions = useMemo(() => {
    if (!patientFilter) {
      return []; // Show no prescriptions if no patient is selected
    }
    return prescriptions.filter(p => p.patientPhoneNumber.includes(patientFilter));
  }, [prescriptions, patientFilter]);
  
  return (
    <div className="container mx-auto max-w-6xl p-4 sm:p-6 md:p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight text-accent sm:text-4xl">
            Patient Prescriptions
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
            Search for a patient to view, add, or manage their prescriptions.
            </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} disabled={!patientFilter}>
            <PlusCircle className="mr-2" />
            Add Prescription
        </Button>
      </div>

      <div className="mb-4 max-w-sm">
        <Label htmlFor="patient-search">Search by Patient Phone Number</Label>
        <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
                id="patient-search"
                value={patientFilter}
                onChange={(e) => setPatientFilter(e.target.value)}
                placeholder="+1..."
                className="pl-10"
            />
        </div>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Medication</TableHead>
              <TableHead>Condition</TableHead>
              <TableHead>Dosage</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
                 <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                    </TableCell>
                </TableRow>
            ) : patientFilter && filteredPrescriptions.length > 0 ? (
              filteredPrescriptions.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-medium">{p.medicationName}</TableCell>
                <TableCell>{p.condition}</TableCell>
                <TableCell>{p.dosage}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="sm" onClick={() => setSelectedPrescription(p)}>
                    Edit
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete the prescription.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(p.id)}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))
            ) : (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                        {patientFilter ? 'No prescriptions found for this patient.' : 'Enter a patient phone number to see prescriptions.'}
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      {isAddDialogOpen && (
        <EditPrescriptionDialog
          onSave={handleAdd}
          onOpenChange={setIsAddDialogOpen}
          mode="add"
          patientPhoneNumber={patientFilter}
        />
      )}

      {selectedPrescription && (
        <EditPrescriptionDialog
          prescription={selectedPrescription}
          onSave={handleUpdate}
          onOpenChange={(open) => !open && setSelectedPrescription(null)}
          mode="edit"
        />
      )}
    </div>
  );
}
