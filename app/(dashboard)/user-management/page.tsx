import { UserManagementPageClient } from "@/components/user-management/user-management-page";
import { Suspense } from "react";

export default function UserManagementPage() {
  return (
    <Suspense fallback={null}>
      <UserManagementPageClient />
    </Suspense>
  );
}