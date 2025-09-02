'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Prescription } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Upload, Loader2 } from 'lucide-react';
import Image from 'next/image';

const emptyPrescription: Omit<Prescription, 'id' | 'patientPhoneNumber'> = {
  medicationName: '',
  dosage: '',
  condition: '',
  times: ['09:00'], // Default time
  startDate: new Date().toISOString().split('T')[0],
  endDate: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString().split('T')[0],
  intakeInstruction: 'with-meal',
  prescriptionPhotoUrl: '',
};


interface EditPrescriptionDialogProps {
  prescription?: Prescription;
  onSave: (prescription: Prescription | Omit<Prescription, 'id'>) => void;
  onOpenChange: (open: boolean) => void;
  mode: 'add' | 'edit';
  patientPhoneNumber?: string; // Required for 'add' mode
}

export function EditPrescriptionDialog({ prescription: initialPrescription, onSave, onOpenChange, mode, patientPhoneNumber }: EditPrescriptionDialogProps) {
  const [prescription, setPrescription] = useState<Omit<Prescription, 'id'>>(
    mode === 'edit' && initialPrescription 
      ? initialPrescription 
      : { ...emptyPrescription, patientPhoneNumber: patientPhoneNumber || '' }
  );
  const [isSaving, setIsSaving] = useState(false);

  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setPrescription(prev => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (value: 'before-meal' | 'after-meal' | 'with-meal') => {
    setPrescription(prev => ({ ...prev, intakeInstruction: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPrescription(prev => ({...prev, prescriptionPhotoUrl: reader.result as string}));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // In a real app, you'd have more robust validation
    if (!prescription.patientPhoneNumber || !prescription.medicationName || !prescription.dosage || !prescription.condition) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out all required fields.",
        });
        setIsSaving(false);
        return;
    }
    
    // The `id` is handled by the parent component (either using existing or creating new)
    await onSave(mode === 'edit' ? { ...(initialPrescription as Prescription), ...prescription } : prescription);
    setIsSaving(false);

    // Toast is now handled by the parent component after the async operation.
  };
  
  const title = mode === 'edit' ? 'Edit Prescription' : 'Add New Prescription';
  const description = mode === 'edit' 
    ? "Make changes to the prescription here. Click save when you're done."
    : "Fill in the details for the new prescription.";

  return (
    <Dialog open={true} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="patientPhoneNumber" className="text-right">
                Patient Phone
              </Label>
              <Input 
                id="patientPhoneNumber" 
                value={prescription.patientPhoneNumber} 
                onChange={handleInputChange}
                className="col-span-3"
                placeholder="+15551234567"
                disabled={mode === 'edit'}
                required
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="medicationName" className="text-right">
                Medication
              </Label>
              <Input 
                id="medicationName" 
                value={prescription.medicationName} 
                onChange={handleInputChange}
                className="col-span-3"
                placeholder="e.g. Metformin"
                required
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="dosage" className="text-right">
                Dosage
              </Label>
              <Input
                id="dosage"
                value={prescription.dosage}
                onChange={handleInputChange}
                className="col-span-3"
                placeholder="e.g. 500 mg tablet"
                required
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="condition" className="text-right">
                Condition
              </Label>
              <Input 
                id="condition" 
                value={prescription.condition} 
                onChange={handleInputChange}
                className="col-span-3" 
                placeholder="e.g. Type 2 Diabetes"
                required
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="intakeInstruction" className="text-right">
                Instruction
              </Label>
               <Select
                value={prescription.intakeInstruction}
                onValueChange={handleSelectChange}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select intake instruction" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="before-meal">Before Meal</SelectItem>
                  <SelectItem value="with-meal">With Meal</SelectItem>
                  <SelectItem value="after-meal">After Meal</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="photo" className="text-right pt-2">
                Photo
              </Label>
              <div className="col-span-3 space-y-2">
                <Input id="photo" type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                <Button type="button" variant="outline" onClick={() => document.getElementById('photo')?.click()}>
                  <Upload className="mr-2"/>
                  Upload Photo
                </Button>
                {prescription.prescriptionPhotoUrl && (
                  <Image 
                    src={prescription.prescriptionPhotoUrl}
                    alt="Prescription preview"
                    width={100}
                    height={100}
                    className="rounded-md border object-contain"
                    data-ai-hint="prescription photo"
                   />
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
