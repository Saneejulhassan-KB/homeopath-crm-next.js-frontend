"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDate, formatTime, getInitials } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Appointment } from "@/types";
import { format } from "date-fns";
import { motion } from "motion/react";
import { CalendarDays, Eye, Pencil, Search, X } from "lucide-react";
import {
  AMOUNT_STATUS_STYLE,
  DISPLAY_STATUS_DOT,
  DISPLAY_STATUS_STYLE,
  TYPE_LABELS,
  VISIT_MODE_STYLE,
  toDisplayStatus,
} from "./constants";

function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

interface AppointmentsTableProps {
  appointments: Appointment[];
  filteredAppointments: Appointment[];
  isLoading: boolean;
  selectedDate: Date | null;
  search: string;
  doctorFilter: string;
  onSearchChange: (value: string) => void;
  onDoctorFilterChange: (value: string) => void;
  onClearDateFilter: () => void;
  onRowClick: (patientId: string) => void;
  onView: (appt: Appointment) => void;
  onEdit: (appt: Appointment) => void;
  onCancel: (id: string) => void;
}

export function AppointmentsTable({
  appointments,
  filteredAppointments,
  isLoading,
  selectedDate,
  search,
  doctorFilter,
  onSearchChange,
  onDoctorFilterChange,
  onClearDateFilter,
  onRowClick,
  onView,
  onEdit,
  onCancel,
}: AppointmentsTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="glass-card overflow-hidden"
      data-ocid="appointments-table-section"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-primary" />
          <h3 className="font-display font-semibold text-foreground text-sm">
            {selectedDate
              ? `Appointments — ${format(selectedDate, "dd MMM yyyy")}`
              : "All Appointments"}
          </h3>
          <span className="text-xs text-muted-foreground bg-muted/40 px-2 py-0.5 rounded-full">
            {filteredAppointments.length}
          </span>
          {selectedDate && (
            <button
              type="button"
              onClick={onClearDateFilter}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-0.5"
              data-ocid="clear-date-filter"
            >
              <X className="h-3 w-3" /> Clear filter
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-56">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search by patient…"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-8 h-8 text-xs"
              data-ocid="appt-search-input"
            />
          </div>
          <Select value={doctorFilter} onValueChange={onDoctorFilterChange}>
            <SelectTrigger
              className="h-8 text-xs w-full sm:w-44"
              data-ocid="appt-doctor-filter"
            >
              <SelectValue placeholder="All Doctors" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Doctors</SelectItem>
              {Array.from(new Set(appointments.map((a) => a.doctor))).map(
                (doc) => (
                  <SelectItem key={doc} value={doc}>
                    {doc}
                  </SelectItem>
                ),
              )}
            </SelectContent>
          </Select>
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
          <tbody>
            {isLoading ? (
              (["r1", "r2", "r3", "r4", "r5"] as const).map((rowKey) => (
                <tr key={rowKey} className="border-b border-border/30">
                  {(
                    [
                      "dt",
                      "pt",
                      "tp",
                      "vm",
                      "dr",
                      "st",
                      "ac",
                      "am",
                      "as",
                    ] as const
                  ).map((col) => (
                    <td key={col} className="px-4 py-3">
                      <div className="h-4 bg-muted/40 rounded animate-pulse" />
                    </td>
                  ))}
                </tr>
              ))
            ) : filteredAppointments.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="py-16 text-center"
                  data-ocid="appt-empty-state"
                >
                  <CalendarDays className="h-8 w-8 text-muted-foreground/40 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">
                    No appointments found
                  </p>
                  <p className="text-xs text-muted-foreground/60 mt-1">
                    {selectedDate
                      ? "Try selecting another date"
                      : "Book an appointment to get started"}
                  </p>
                </td>
              </tr>
            ) : (
              filteredAppointments.map((appt) => (
                <tr
                  key={appt.id}
                  className="border-b border-border/30 hover:bg-white/5 dark:hover:bg-white/3 transition-smooth group cursor-pointer"
                  onClick={() => onRowClick(appt.patientId)}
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
                            onView(appt);
                          }}
                          title="View details"
                          data-ocid={`appt-view-${appt.id}`}
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEdit(appt);
                          }}
                          title="Edit / Reschedule"
                          data-ocid={`appt-edit-${appt.id}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive hover:text-destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            onCancel(appt.id);
                          }}
                          title="Cancel"
                          data-ocid={`appt-cancel-${appt.id}`}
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
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}