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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { patients } from "@/data/patients";
import { getInitials } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { AppointmentType, VisitMode } from "@/types";
import { format } from "date-fns";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { DOCTORS } from "./constants";

export interface BookForm {
  patientId: string;
  date: string;
  time: string;
  type: AppointmentType;
  visitMode: VisitMode;
  doctor: string;
  notes: string;
}

const DEFAULT_BOOK: BookForm = {
  patientId: "",
  date: format(new Date(), "yyyy-MM-dd"),
  time: "09:00",
  type: "consultation",
  visitMode: "OP",
  doctor: DOCTORS[0],
  notes: "",
};

interface BookModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: BookForm) => void;
  initialDate?: string;
}

export function BookAppointmentModal({
  open,
  onClose,
  onSubmit,
  initialDate,
}: BookModalProps) {
  const [form, setForm] = useState<BookForm>({
    ...DEFAULT_BOOK,
    date: initialDate ?? DEFAULT_BOOK.date,
  });
  const [patientSearch, setPatientSearch] = useState("");
  const [patientDropdownOpen, setPatientDropdownOpen] = useState(false);

  useEffect(() => {
    if (open) {
      setForm({
        ...DEFAULT_BOOK,
        date: initialDate ?? DEFAULT_BOOK.date,
      });
      setPatientSearch("");
      setPatientDropdownOpen(false);
    }
  }, [open, initialDate]);

  const set = <K extends keyof BookForm>(key: K, value: BookForm[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const filteredPatients = useMemo(() => {
    const q = patientSearch.toLowerCase().trim();
    if (!q) return patients.slice(0, 8);
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.registrationId.toLowerCase().includes(q) ||
        p.phone.includes(q),
    );
  }, [patientSearch]);

  const selectedPatient = patients.find((p) => p.id === form.patientId);

  function handlePatientSelect(patientId: string, patientName: string) {
    set("patientId", patientId);
    setPatientSearch(patientName);
    setPatientDropdownOpen(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.patientId) {
      toast.error("Please select a patient");
      return;
    }
    onSubmit(form);
    setForm({ ...DEFAULT_BOOK, date: initialDate ?? DEFAULT_BOOK.date });
    setPatientSearch("");
  }

  function handleClose() {
    setPatientSearch("");
    setPatientDropdownOpen(false);
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-lg glass" data-ocid="book-appt-modal">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            Book Appointment
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="patient-search">Patient</Label>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
              <Input
                id="patient-search"
                placeholder="Search by name, Reg ID, or phone…"
                value={patientSearch}
                onChange={(e) => {
                  setPatientSearch(e.target.value);
                  setPatientDropdownOpen(true);
                  if (!e.target.value) set("patientId", "");
                }}
                onFocus={() => setPatientDropdownOpen(true)}
                onBlur={() =>
                  setTimeout(() => setPatientDropdownOpen(false), 150)
                }
                autoComplete="off"
                className="pl-8"
                data-ocid="book-patient-search"
              />
              {selectedPatient && patientSearch === selectedPatient.name && (
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground bg-primary/10 text-primary px-1.5 py-0.5 rounded font-medium">
                  {selectedPatient.registrationId}
                </span>
              )}
              {patientDropdownOpen && filteredPatients.length > 0 && (
                <div className="absolute top-full left-0 right-0 z-50 mt-1 rounded-lg border border-border/60 bg-card shadow-lg overflow-hidden">
                  <ul className="max-h-48 overflow-y-auto py-1">
                    {filteredPatients.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          className="w-full flex items-center gap-3 px-3 py-2 hover:bg-muted/50 transition-colors text-left"
                          onMouseDown={() => handlePatientSelect(p.id, p.name)}
                          data-ocid={`book-patient-option-${p.id}`}
                        >
                          <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-primary text-[10px] font-bold shrink-0">
                            {getInitials(p.name)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {p.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {p.registrationId} · {p.phone}
                            </p>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="book-date">Date</Label>
              <Input
                id="book-date"
                type="date"
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
                data-ocid="book-date-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="book-time">Time</Label>
              <Input
                id="book-time"
                type="time"
                value={form.time}
                onChange={(e) => set("time", e.target.value)}
                data-ocid="book-time-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select
                value={form.type}
                onValueChange={(v) => set("type", v as AppointmentType)}
              >
                <SelectTrigger data-ocid="book-type-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="consultation">Consultation</SelectItem>
                  <SelectItem value="follow-up">Follow-up</SelectItem>
                  <SelectItem value="case-taking">Case Taking</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Doctor</Label>
              <Select
                value={form.doctor}
                onValueChange={(v) => set("doctor", v)}
              >
                <SelectTrigger data-ocid="book-doctor-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DOCTORS.map((doc) => (
                    <SelectItem key={doc} value={doc}>
                      {doc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-sm font-medium leading-none text-foreground">
              Visit Mode
            </span>
            <div className="flex gap-2 mt-1" data-ocid="book-visit-mode-toggle">
              {(["OP", "Online"] as VisitMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => set("visitMode", mode)}
                  className={cn(
                    "flex-1 py-2 rounded-lg text-sm font-medium border transition-all duration-200",
                    form.visitMode === mode
                      ? mode === "OP"
                        ? "bg-blue-500/20 border-blue-500/40 text-blue-400 shadow-sm"
                        : "bg-violet-500/20 border-violet-500/40 text-violet-400 shadow-sm"
                      : "bg-muted/30 border-border/40 text-muted-foreground hover:bg-muted/50",
                  )}
                  data-ocid={`book-visit-mode-${mode.toLowerCase()}`}
                >
                  {mode === "OP" ? "🏥 OP (In-person)" : "💻 Online"}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="book-notes">Notes</Label>
            <Textarea
              id="book-notes"
              placeholder="Case notes, reason for visit…"
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              rows={3}
              data-ocid="book-notes-input"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" data-ocid="book-submit-btn">
              Book Appointment
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}