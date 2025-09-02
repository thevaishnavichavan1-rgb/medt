import { prescriptions } from '@/lib/mock-data';
import DashboardClient from '@/components/dashboard/dashboard-client';

export default function DashboardPage() {
  // In a real app, you would fetch prescriptions for the logged-in user.
  // For this MVP, we'll use mock data.
  return <DashboardClient prescriptions={prescriptions} />;
}
