"use client";

import {
  DEFAULT_ACCENT_ID,
  applyAccentToDocument,
} from "@/lib/accentColors";
import {
  clearDemoSession,
  loadDemoSession,
  saveDemoSession,
} from "@/lib/demo-session/storage";
import type { DemoUser } from "@/lib/demo-session/types";
import { notifications as seedNotifications } from "@/data/notifications";
import type { Language, Notification, RoleId } from "@/types";
import { useTheme } from "next-themes";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const DEMO_USER: DemoUser = {
  id: "demo-admin",
  name: "Dr. Arjun Mehta",
  email: "admin@homeopath.com",
  role: "main-admin",
};

interface ShellContextValue {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  accentColor: string;
  setAccentColor: (id: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  /** Zustand-compatible theme label for Topbar icons */
  theme: "light" | "dark";
  toggleTheme: () => void;
  currentRole: RoleId | null;
  setRole: (role: RoleId | null) => void;
  currentUser: DemoUser | null;
  isAuthenticated: boolean;
  /** False until client has read sessionStorage (avoids SSR hydration mismatch). */
  authReady: boolean;
  signInDemo: (role?: RoleId) => void;
  signOutDemo: () => void;
}

const ShellContext = createContext<ShellContextValue | null>(null);

export function ShellProvider({ children }: { children: ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [accentColor, setAccentColorState] = useState(DEFAULT_ACCENT_ID);
  const [language, setLanguage] = useState<Language>("en");
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] =
    useState<Notification[]>(seedNotifications);
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(null);
  const [currentRole, setCurrentRole] = useState<RoleId | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const stored = loadDemoSession();
    if (stored) {
      setCurrentUser(stored.user);
      setCurrentRole(stored.role);
    }
    setAuthReady(true);
  }, []);

  const theme: "light" | "dark" =
    resolvedTheme === "dark" ? "dark" : "light";

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((open) => !open);
  }, []);

  const setAccentColor = useCallback((id: string) => {
    setAccentColorState(id);
  }, []);

  useEffect(() => {
    applyAccentToDocument(accentColor, theme === "dark");
  }, [accentColor, theme]);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const setRole = useCallback(
    (role: RoleId | null) => {
      setCurrentRole(role);
      if (role && currentUser) {
        const user = { ...currentUser, role };
        setCurrentUser(user);
        saveDemoSession({ user, role });
      } else if (!role) {
        clearDemoSession();
      }
    },
    [currentUser],
  );

  const signInDemo = useCallback((role: RoleId = "main-admin") => {
    const user = { ...DEMO_USER, role };
    setCurrentUser(user);
    setCurrentRole(role);
    saveDemoSession({ user, role });
  }, []);

  const signOutDemo = useCallback(() => {
    setCurrentUser(null);
    setCurrentRole(null);
    clearDemoSession();
  }, []);

  const value = useMemo<ShellContextValue>(
    () => ({
      sidebarOpen,
      toggleSidebar,
      setSidebarOpen,
      accentColor,
      setAccentColor,
      language,
      setLanguage,
      searchQuery,
      setSearchQuery,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      theme,
      toggleTheme,
      currentRole,
      setRole,
      currentUser,
      isAuthenticated: currentRole !== null && currentUser !== null,
      authReady,
      signInDemo,
      signOutDemo,
    }),
    [
      sidebarOpen,
      toggleSidebar,
      accentColor,
      setAccentColor,
      language,
      searchQuery,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      theme,
      toggleTheme,
      currentRole,
      setRole,
      currentUser,
      authReady,
      signInDemo,
      signOutDemo,
    ],
  );

  return (
    <ShellContext.Provider value={value}>{children}</ShellContext.Provider>
  );
}

export function useShell(): ShellContextValue {
  const ctx = useContext(ShellContext);
  if (!ctx) {
    throw new Error("useShell must be used within ShellProvider");
  }
  return ctx;
}