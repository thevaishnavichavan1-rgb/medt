'use client';

import { Clock, Pill, Utensils, CheckCircle2, XCircle, Check, X, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Dose } from '@/lib/types';
import { Badge } from '../ui/badge';

interface MedicationCardProps {
  dose: Dose;
  onStatusChange: (doseId: string, status: 'taken' | 'missed') => void;
}

const instructionTextMap = {
  'before-meal': 'Before Meal',
  'after-meal': 'After Meal',
  'with-meal': 'With Meal',
};

export default function MedicationCard({ dose, onStatusChange }: MedicationCardProps) {
  const { prescription, scheduledTime, status } = dose;

  const handleTaken = () => {
    onStatusChange(dose.id, 'taken');
  };

  const handleMissed = () => {
    onStatusChange(dose.id, 'missed');
  };

  return (
    <Card
      className={cn(
        'transition-all duration-300',
        status === 'taken' && 'bg-primary/10 border-primary/50',
        status === 'missed' && 'bg-destructive/10 border-destructive/50'
      )}
    >
      <CardHeader className="flex-row items-start gap-4 space-y-0">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          <Pill className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1">
          <CardTitle>{prescription.medicationName}</CardTitle>
          <CardDescription>{prescription.dosage}</CardDescription>
        </div>
        {status !== 'pending' && (
             <Badge variant={status === 'taken' ? 'default' : 'destructive'} className={cn(
                'capitalize',
                status === 'taken' && 'bg-green-500 hover:bg-green-500/90 text-white',
                status === 'missed' && 'bg-red-500 hover:bg-red-500/90 text-white'
             )}>
                {status === 'taken' ? <Check className='mr-1 h-3 w-3'/> : <X className='mr-1 h-3 w-3'/>}
                {status}
             </Badge>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Stethoscope className="h-4 w-4" />
            <span>For: {prescription.condition}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>Scheduled for {scheduledTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <Utensils className="h-4 w-4" />
            <span>{instructionTextMap[prescription.intakeInstruction]}</span>
          </div>
        </div>
      </CardContent>
      {status === 'pending' && (
        <CardFooter className="flex gap-2">
          <Button
            onClick={handleTaken}
            className="w-full bg-green-500 hover:bg-green-600 text-white"
          >
            <CheckCircle2 className="mr-2" /> Taken
          </Button>
          <Button
            onClick={handleMissed}
            variant="outline"
            className="w-full text-destructive border-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <XCircle className="mr-2" /> Missed
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
