import { prescriptions } from '@/lib/mock-data';
import PharmacistDashboardClient from '@/components/pharmacist/dashboard-client';

export default function PharmacistDashboardPage() {
  // In a real app, you would fetch prescriptions for the pharmacist's patients.
  // For this MVP, we'll use all mock data.
  return <PharmacistDashboardClient initialPrescriptions={prescriptions} />;
}
