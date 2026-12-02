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

interface WaitingRescheduleModalProps {
  appointment: Appointment | null;
  onClose: () => void;
  onSave: (date: string, time: string) => void;
}

export function WaitingRescheduleModal({
  appointment,
  onClose,
  onSave,
}: WaitingRescheduleModalProps) {
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleTime, setRescheduleTime] = useState("");

  useEffect(() => {
    if (appointment) {
      setRescheduleDate(appointment.date);
      setRescheduleTime(appointment.time);
    }
  }, [appointment]);

  if (!appointment) return null;

  function handleRescheduleSave(e: React.FormEvent) {
    e.preventDefault();
    onSave(rescheduleDate, rescheduleTime);
  }

  return (
    <Dialog open={!!appointment} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-sm glass"
        data-ocid="waiting-reschedule-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display">
            Reschedule Appointment
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleRescheduleSave} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label>New Date</Label>
            <Input
              type="date"
              value={rescheduleDate}
              onChange={(e) => setRescheduleDate(e.target.value)}
              data-ocid="waiting-reschedule-date-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>New Time</Label>
            <Input
              type="time"
              value={rescheduleTime}
              onChange={(e) => setRescheduleTime(e.target.value)}
              data-ocid="waiting-reschedule-time-input"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" data-ocid="waiting-reschedule-save-btn">
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}