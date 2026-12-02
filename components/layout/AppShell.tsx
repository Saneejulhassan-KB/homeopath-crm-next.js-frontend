"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { useShell } from "@/components/providers/shell-provider";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { DEFAULT_ACCENT_ID, applyAccentToDocument } from "@/lib/accentColors";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, authReady, accentColor, theme } = useShell();
  const router = useRouter();

  useEffect(() => {
    if (!authReady) return;
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [authReady, isAuthenticated, router]);

  useEffect(() => {
    applyAccentToDocument(
      accentColor ?? DEFAULT_ACCENT_ID,
      theme === "dark",
    );
  }, [accentColor, theme]);

  if (!authReady || !isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <div className="hidden md:flex flex-col h-full shrink-0">
        <Sidebar />
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          className="p-0 w-60 glass border-r border-white/10 bg-card/95 backdrop-blur-xl"
        >
          <Sidebar mobile onClose={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar onMobileMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto" data-ocid="main-content">
          <motion.div
            key="page-content"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="p-4 md:p-6 max-w-[1600px] mx-auto w-full"
          >
            {children}
          </motion.div>
        </main>

        <footer className="border-t border-white/8 bg-card/30 backdrop-blur-sm px-6 py-3 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} HomeoPath CRM. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}