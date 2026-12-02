"use client";

import { useShell } from "@/components/providers/shell-provider";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import dynamic from "next/dynamic";

const AdminDashboard = dynamic(
  () =>
    import("@/components/dashboard/admin-dashboard").then(
      (mod) => mod.AdminDashboard,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-6" data-ocid="dashboard-loading">
        <LoadingSkeleton variant="cards" rows={5} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <LoadingSkeleton variant="chart" />
          <LoadingSkeleton variant="chart" />
        </div>
        <LoadingSkeleton variant="table" rows={5} cols={4} />
      </div>
    ),
  },
);

export function DashboardPageClient() {
  const { currentRole } = useShell();

  if (!currentRole) {
    return null;
  }

  return <AdminDashboard roleId={currentRole} />;
}