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

interface EditPrescriptionDialogProps {
  prescription: Prescription;
  onUpdate: (prescription: Prescription) => void;
  onOpenChange: (open: boolean) => void;
}

export function EditPrescriptionDialog({ prescription, onUpdate, onOpenChange }: EditPrescriptionDialogProps) {
  const [medicationName, setMedicationName] = useState(prescription.medicationName);
  const [dosage, setDosage] = useState(prescription.dosage);
  const [intakeInstruction, setIntakeInstruction] = useState(prescription.intakeInstruction);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ ...prescription, medicationName, dosage, intakeInstruction });
     toast({
        title: 'Success!',
        description: 'The prescription has been updated.',
      });
  };

  return (
    <Dialog open={true} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Prescription</DialogTitle>
            <DialogDescription>
              Make changes to the prescription here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="medication" className="text-right">
                Medication
              </Label>
              <Input 
                id="medication" 
                value={medicationName} 
                onChange={(e) => setMedicationName(e.target.value)}
                className="col-span-3" 
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="dosage" className="text-right">
                Dosage
              </Label>
              <Input
                id="dosage"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="col-span-3"
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="intakeInstruction" className="text-right">
                Instruction
              </Label>
               <Select
                value={intakeInstruction}
                onValueChange={(value: 'before-meal' | 'after-meal' | 'with-meal') => setIntakeInstruction(value)}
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
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="condition" className="text-right">
                Condition
              </Label>
              <Input id="condition" value={prescription.condition} disabled className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
