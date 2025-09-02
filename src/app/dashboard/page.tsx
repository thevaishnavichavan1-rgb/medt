import DashboardClient from '@/components/dashboard/dashboard-client';

export default function DashboardPage() {
  // In a real app, you would fetch prescriptions for the logged-in user.
  // For this MVP, we use a shared context to simulate a data source.
  return <DashboardClient />;
}
