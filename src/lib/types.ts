export interface Prescription {
  id: string;
  patientPhoneNumber: string;
  medicationName: string;
  dosage: string;
  condition: string;
  times: string[];
  startDate: string; // ISO string
  endDate: string; // ISO string
  intakeInstruction: 'before-meal' | 'after-meal' | 'with-meal';
}

export interface Dose {
  id: string;
  prescription: Prescription;
  scheduledTime: string;
  status: 'pending' | 'taken' | 'missed';
}
