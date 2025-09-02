// This file is no longer the primary source of data,
// as the app is now connected to Firebase Firestore.
// It is kept for reference or potential fallback.
import type { Prescription } from './types';

const today = new Date();
const startDate = new Date();
startDate.setDate(today.getDate() - 5);
const endDate = new Date();
endDate.setDate(today.getDate() + 25);

export const prescriptions: Prescription[] = [
  // Patient 1: +15551234567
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
    prescriptionPhotoUrl: 'https://picsum.photos/seed/pre1/200/300',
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
    prescriptionPhotoUrl: 'https://picsum.photos/seed/pre2/200/300',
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
  // Patient 2: +15559876543
  {
    id: 'pre5',
    patientPhoneNumber: '+15559876543',
    medicationName: 'Sertraline',
    dosage: '50 mg tablet',
    condition: 'Depression',
    times: ['09:00'],
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
    intakeInstruction: 'with-meal',
    prescriptionPhotoUrl: 'https://picsum.photos/seed/pre5/200/300',
  },
  {
    id: 'pre6',
    patientPhoneNumber: '+15559876543',
    medicationName: 'Albuterol',
    dosage: '90 mcg/actuation inhaler',
    condition: 'Asthma',
    times: ['08:00', '16:00'],
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
    intakeInstruction: 'with-meal', // This may not be applicable for inhaler, but for demo purpose
  },
];
