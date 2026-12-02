import type { DemoUser } from "@/lib/demo-session/types";
import type { RoleId } from "@/types";

const SESSION_KEY = "hcrm_demo_shell_session";

export interface StoredDemoSession {
  user: DemoUser;
  role: RoleId;
}

export function loadDemoSession(): StoredDemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredDemoSession;
    if (!parsed?.user?.id || !parsed.role) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveDemoSession(session: StoredDemoSession): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearDemoSession(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(SESSION_KEY);
}