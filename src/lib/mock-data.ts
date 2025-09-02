import type { Prescription } from './types';

const today = new Date();
const startDate = new Date();
startDate.setDate(today.getDate() - 5);
const endDate = new Date();
endDate.setDate(today.getDate() + 25);

export const prescriptions: Prescription[] = [
  {
    id: 'pre1',
    patientPhoneNumber: '+15551234567',
    medicationName: 'Metformin',
    dosage: '500 mg tablet',
    condition: 'Type 2 Diabetes',
    times: ['08:00', '20:00'],
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
    intakeInstruction: 'after-meal',
  },
  {
    id: 'pre2',
    patientPhoneNumber: '+15551234567',
    medicationName: 'Lisinopril',
    dosage: '10 mg tablet',
    condition: 'Hypertension',
    times: ['09:00'],
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
    intakeInstruction: 'before-meal',
  },
  {
    id: 'pre3',
    patientPhoneNumber: '+15551234567',
    medicationName: 'Atorvastatin',
    dosage: '20 mg tablet',
    condition: 'High Cholesterol',
    times: ['21:00'],
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
    intakeInstruction: 'after-meal',
  },
  {
    id: 'pre4',
    patientPhoneNumber: '+15551234567',
    medicationName: 'Amoxicillin',
    dosage: '250mg capsule',
    condition: 'Bacterial Infection',
    times: ['08:30', '14:30', '20:30'],
    startDate: startDate.toISOString(),
    endDate: new Date(new Date().setDate(today.getDate() + 5)).toISOString(),
    intakeInstruction: 'with-meal',
  },
];
