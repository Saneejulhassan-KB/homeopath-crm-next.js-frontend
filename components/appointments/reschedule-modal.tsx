"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Appointment } from "@/types";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface RescheduleModalProps {
  appointment: Appointment | null;
  onClose: () => void;
  onSave: (id: string, updates: Partial<Appointment>) => void;
}

export function RescheduleModal({
  appointment,
  onClose,
  onSave,
}: RescheduleModalProps) {
  const [date, setDate] = useState(appointment?.date ?? "");
  const [time, setTime] = useState(appointment?.time ?? "");

  useEffect(() => {
    if (appointment) {
      setDate(appointment.date);
      setTime(appointment.time);
    }
  }, [appointment]);

  if (!appointment) return null;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    onSave(appointment!.id, { date, time });
    toast.success("Appointment rescheduled!");
    onClose();
  }

  return (
    <Dialog open={!!appointment} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-sm glass" data-ocid="reschedule-modal">
        <DialogHeader>
          <DialogTitle className="font-display">
            Reschedule Appointment
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSave} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label>New Date</Label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              data-ocid="reschedule-date-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>New Time</Label>
            <Input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              data-ocid="reschedule-time-input"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" data-ocid="reschedule-save-btn">
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}