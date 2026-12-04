import SearchReadiness from '@/components/admin/SearchReadiness';
import AdminOverview from '@/components/admin/AdminOverview';
import OperationsHealth from '@/components/admin/OperationsHealth';

export default function AdminDashboardPage() {
  return <><OperationsHealth /><SearchReadiness /><AdminOverview /></>;
}
