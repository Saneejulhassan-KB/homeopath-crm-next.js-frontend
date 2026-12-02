"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { patients } from "@/data/patients";
import { formatDate, formatTime, getInitials } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Appointment } from "@/types";
import {
  DISPLAY_STATUS_DOT,
  DISPLAY_STATUS_STYLE,
  TYPE_LABELS,
  toDisplayStatus,
} from "./constants";

interface DetailModalProps {
  appointment: Appointment | null;
  onClose: () => void;
  onCancel: (id: string) => void;
  onEdit: (appt: Appointment) => void;
}

export function AppointmentDetailModal({
  appointment,
  onClose,
  onCancel,
  onEdit,
}: DetailModalProps) {
  if (!appointment) return null;
  const patient = patients.find((p) => p.id === appointment.patientId);

  return (
    <Dialog open={!!appointment} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg glass" data-ocid="appt-detail-modal">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            Appointment Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-1">
          {patient && (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold shrink-0">
                {getInitials(patient.name)}
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">
                  {patient.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {patient.age}y · {patient.gender} · {patient.bloodGroup}
                </p>
                <p className="text-xs text-muted-foreground">{patient.phone}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              ["Date", formatDate(appointment.date)],
              ["Time", formatTime(appointment.time)],
              ["Type", TYPE_LABELS[appointment.type]],
              ["Doctor", appointment.doctor],
            ].map(([label, val]) => (
              <div key={label} className="space-y-0.5">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="font-medium text-foreground">{val}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Status:</span>
            {(() => {
              const ds = toDisplayStatus(appointment.status);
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
          </div>

          {appointment.notes && (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Notes</p>
              <p className="text-sm text-foreground bg-muted/30 rounded-lg p-3 leading-relaxed">
                {appointment.notes}
              </p>
            </div>
          )}

          <div className="flex justify-between gap-2 pt-1">
            {appointment.status !== "cancelled" &&
              appointment.status !== "completed" && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    onCancel(appointment.id);
                    onClose();
                  }}
                  data-ocid="appt-cancel-btn"
                >
                  Cancel Appointment
                </Button>
              )}
            <div className="flex gap-2 ml-auto">
              <Button variant="ghost" size="sm" onClick={onClose}>
                Close
              </Button>
              {appointment.status !== "cancelled" &&
                appointment.status !== "completed" && (
                  <Button
                    size="sm"
                    onClick={() => {
                      onEdit(appointment);
                      onClose();
                    }}
                    data-ocid="appt-reschedule-btn"
                  >
                    Reschedule
                  </Button>
                )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}