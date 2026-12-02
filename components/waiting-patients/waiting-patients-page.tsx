"use client";

import {
  AMOUNT_STATUS_STYLE,
  DISPLAY_STATUS_DOT,
  DISPLAY_STATUS_STYLE,
  TYPE_LABELS,
  VISIT_MODE_STYLE,
  toDisplayStatus,
} from "@/components/appointments/constants";
import { WaitingRescheduleModal } from "@/components/waiting-patients/waiting-reschedule-modal";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { appointments as mockAppointments } from "@/data/appointments";
import { formatDate, formatTime, getInitials } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Appointment } from "@/types";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, CalendarDays, Eye, Pencil, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

function formatCurrency(amount: number): string {
  return `\u20b9${amount.toLocaleString("en-IN")}`;
}

export function WaitingPatientsPageClient() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [rescheduleAppt, setRescheduleAppt] = useState<Appointment | null>(
    null,
  );
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setAppointments(mockAppointments);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  function updateAppointment(id: string, updates: Partial<Appointment>) {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    );
  }

  function handleRowClick(patientId: string) {
    router.push(`/patients/${patientId}`);
  }

  const pendingAppointments = useMemo(() => {
    let list = appointments.filter(
      (a) => a.status === "pending" || a.status === "confirmed",
    );
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((a) => a.patientName.toLowerCase().includes(q));
    }
    return list.sort((a, b) => {
      const d = a.date.localeCompare(b.date);
      if (d !== 0) return d;
      return a.time.localeCompare(b.time);
    });
  }, [appointments, search]);

  function handleCancel(id: string) {
    updateAppointment(id, { status: "cancelled" });
    toast.success("Appointment cancelled.");
  }

  function openReschedule(appt: Appointment) {
    setRescheduleAppt(appt);
  }

  function handleRescheduleSave(date: string, time: string) {
    if (rescheduleAppt) {
      updateAppointment(rescheduleAppt.id, { date, time });
      toast.success("Appointment rescheduled!");
      setRescheduleAppt(null);
    }
  }

  return (
    <div className="space-y-6" data-ocid="waiting-patients-page">
      <PageHeader
        title="Waiting Patients"
        description="All pending appointments awaiting consultation."
        breadcrumb={[
          { label: "Dashboard", href: "/" },
          { label: "Waiting Patients" },
        ]}
        action={{
          label: "Back to Dashboard",
          icon: <ArrowLeft className="h-4 w-4" />,
          onClick: () => router.push("/"),
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="glass-card overflow-hidden"
        data-ocid="waiting-patients-table-section"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border-b border-border/50">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary" />
            <h3 className="font-display font-semibold text-foreground text-sm">
              Pending Appointments
            </h3>
            <span className="text-xs text-muted-foreground bg-muted/40 px-2 py-0.5 rounded-full">
              {pendingAppointments.length}
            </span>
          </div>
          <div className="relative w-full sm:w-56">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              placeholder="Search by patient…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 h-8 text-xs w-full rounded-md border border-white/10 bg-white/5 px-3 py-1 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              data-ocid="waiting-patients-search-input"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50 bg-muted/20">
                {[
                  "Date & Time",
                  "Name",
                  "Type",
                  "OP/Online",
                  "Doctor",
                  "Status",
                  "Actions",
                  "Amount",
                  "Amount Status",
                ].map((col) => (
                  <th
                    key={col}
                    className="text-left text-xs font-medium text-muted-foreground px-4 py-3 whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <AnimatePresence mode="popLayout">
              <tbody>
                {pendingAppointments.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="py-16 text-center"
                      data-ocid="waiting-patients-empty-state"
                    >
                      <CalendarDays className="h-8 w-8 text-muted-foreground/40 mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">
                        No pending appointments
                      </p>
                      <p className="text-xs text-muted-foreground/60 mt-1">
                        All patients have been attended to
                      </p>
                    </td>
                  </tr>
                ) : (
                  pendingAppointments.map((appt, idx) => (
                    <motion.tr
                      key={appt.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                      className="border-b border-border/30 hover:bg-white/5 dark:hover:bg-white/3 transition-smooth group cursor-pointer"
                      onClick={() => handleRowClick(appt.patientId)}
                      data-ocid={`waiting-patient-row-${appt.id}`}
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="font-medium text-foreground text-xs">
                          {formatDate(appt.date)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {formatTime(appt.time)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center text-primary text-[10px] font-bold shrink-0">
                            {getInitials(appt.patientName)}
                          </div>
                          <span className="font-medium text-foreground text-xs truncate max-w-[130px]">
                            {appt.patientName}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-xs text-muted-foreground">
                          {TYPE_LABELS[appt.type] ?? appt.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={cn(
                            "text-[10px] font-medium px-1.5 py-0.5 rounded-full",
                            VISIT_MODE_STYLE[appt.visitMode ?? "OP"],
                          )}
                        >
                          {appt.visitMode ?? "OP"}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-xs text-foreground">
                          {appt.doctor}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {(() => {
                          const ds = toDisplayStatus(appt.status);
                          return (
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full capitalize",
                                DISPLAY_STATUS_STYLE[ds],
                              )}
                            >
                              <span
                                className={cn(
                                  "w-1.5 h-1.5 rounded-full shrink-0",
                                  DISPLAY_STATUS_DOT[ds],
                                )}
                              />
                              {ds}
                            </span>
                          );
                        })()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 opacity-50 group-hover:opacity-100 transition-smooth">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRowClick(appt.patientId);
                            }}
                            title="View patient"
                            data-ocid={`waiting-patient-view-${appt.id}`}
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={(e) => {
                              e.stopPropagation();
                              openReschedule(appt);
                            }}
                            title="Edit / Reschedule"
                            data-ocid={`waiting-patient-edit-${appt.id}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive hover:text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCancel(appt.id);
                            }}
                            title="Cancel"
                            data-ocid={`waiting-patient-cancel-${appt.id}`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-xs font-medium text-foreground">
                          {appt.amount != null
                            ? formatCurrency(appt.amount)
                            : "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {appt.amountStatus != null ? (
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full capitalize",
                              AMOUNT_STATUS_STYLE[appt.amountStatus],
                            )}
                          >
                            {appt.amountStatus}
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            —
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </AnimatePresence>
          </table>
        </div>
      </motion.div>

      <WaitingRescheduleModal
        appointment={rescheduleAppt}
        onClose={() => setRescheduleAppt(null)}
        onSave={handleRescheduleSave}
      />
    </div>
  );
}