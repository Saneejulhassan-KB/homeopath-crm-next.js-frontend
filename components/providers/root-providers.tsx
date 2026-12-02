"use client";

import { ShellProvider } from "@/components/providers/shell-provider";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

export function RootProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <ShellProvider>
        {children}
        <Toaster
          richColors
          position="top-right"
          toastOptions={{
            className: "glass border border-white/10",
          }}
        />
      </ShellProvider>
    </ThemeProvider>
  );
}