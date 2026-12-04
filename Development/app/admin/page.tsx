import { AdminInsights } from '@/frontend/components/admin/admin-insights'
import { AdminOverview } from '@/frontend/components/admin/admin-overview'

export default function AdminPage() {
  return (
    <>
      <AdminOverview />
      <AdminInsights />
    </>
  )
}