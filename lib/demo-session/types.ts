import type { RoleId } from "@/types";

/** In-memory demo user for shell navigation during frontend-only development. */
export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: RoleId;
}