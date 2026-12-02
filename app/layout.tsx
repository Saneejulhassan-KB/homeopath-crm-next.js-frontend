import { RootProviders } from "@/components/providers/root-providers";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeoPath CRM — Homeopathy Clinic Management",
  description:
    "Premium CRM for Homeopathy Clinics worldwide — manage patients, appointments, prescriptions, and more.",
  openGraph: {
    title: "HomeoPath CRM",
    description: "Premium CRM for Homeopathy Clinics worldwide.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}