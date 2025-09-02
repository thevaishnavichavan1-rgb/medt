import PharmacistDashboardClient from '@/components/pharmacist/dashboard-client';

export default function PharmacistDashboardPage() {
  // In a real app, you would fetch prescriptions for the pharmacist's patients.
  // For this MVP, we use a shared context to simulate a data source.
  return <PharmacistDashboardClient />;
}
