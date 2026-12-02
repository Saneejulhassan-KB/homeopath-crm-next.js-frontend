import { DEMO_CLINICS } from "@/data/dashboard-clinics";
import type { Clinic, StaffAccount } from "@/types";

/** Clinics visible to the demo admin in Staff Management. */
export const staffClinics: Clinic[] = DEMO_CLINICS.map((c) => ({
  ...c,
  createdAt: "2026-01-01T00:00:00.000Z",
  ownerId: "demo-admin",
}));

/** In-memory seed aligned with demo login admin (single clinic until staff are created). */
export const initialStaffAccounts: StaffAccount[] = [
  {
    id: "demo-admin",
    email: "admin@homeopath.com",
    role: "main-admin",
    name: "Dr. Arjun Mehta",
    phone: "+91-98765-43210",
    clinicIds: ["clinic-demo-1"],
    permissions: { canCreateAccounts: true },
    isActive: true,
  },
];