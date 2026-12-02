"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Patient } from "@/types";
import { formatDate, getInitials } from "@/lib/formatters";
import {
  Activity,
  Briefcase,
  Calendar,
  Droplets,
  HeartPulse,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
  Users,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

interface ViewDetail {
  icon: ReactNode;
  label: string;
  value: string | number | undefined;
  accent?: boolean;
}

function DetailField({ icon, label, value, accent }: ViewDetail) {
  return (
    <div className="flex flex-col gap-1 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/8 transition-colors">
      <div className="flex items-center gap-1.5 text-muted-foreground">
        <span
          className={`w-3.5 h-3.5 shrink-0 ${accent ? "text-primary" : ""}`}
        >
          {icon}
        </span>
        <span className="text-[11px] font-medium uppercase tracking-wide">
          {label}
        </span>
      </div>
      <p
        className={`text-sm font-semibold truncate ${accent ? "text-primary" : "text-foreground"}`}
      >
        {value ?? (
          <span className="text-muted-foreground italic font-normal">—</span>
        )}
      </p>
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5 mt-1">
      {children}
    </h3>
  );
}

export function ViewPatientModal({
  open,
  onClose,
  patient,
}: {
  open: boolean;
  onClose: () => void;
  patient: Patient | null;
}) {
  if (!patient) return null;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-2xl max-h-[90vh] overflow-y-auto glass-card p-0"
        showCloseButton={false}
      >
        <div className="relative flex items-center gap-4 px-6 pt-6 pb-4 border-b border-white/10">
          <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-lg font-bold text-primary shrink-0 shadow-lg">
            {getInitials(patient.name)}
          </div>
          <div className="flex-1 min-w-0">
            <DialogTitle className="font-display text-xl font-bold text-foreground truncate">
              {patient.name}
            </DialogTitle>
            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
              <span className="text-xs font-mono font-semibold text-primary/80 bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                {patient.registrationId}
              </span>
              <span className="text-xs text-muted-foreground">
                {patient.age} yrs · {patient.gender}
              </span>
              {patient.bloodGroup && (
                <span className="text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-md">
                  {patient.bloodGroup}
                </span>
              )}
              {patient.status && (
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${patient.status === "active" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : "text-muted-foreground bg-white/5 border-white/10"}`}
                >
                  {patient.status}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors"
            data-ocid="patients.view-modal.close_button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          <div>
            <SectionTitle>Personal Info</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <DetailField
                icon={<User className="w-3.5 h-3.5" />}
                label="Full Name"
                value={patient.name}
                accent
              />
              <DetailField
                icon={<User className="w-3.5 h-3.5" />}
                label="Age"
                value={`${patient.age} years`}
              />
              <DetailField
                icon={<User className="w-3.5 h-3.5" />}
                label="Gender"
                value={patient.gender}
              />
              <DetailField
                icon={<Calendar className="w-3.5 h-3.5" />}
                label="Date of Birth"
                value={patient.dob ? formatDate(patient.dob) : undefined}
              />
              <DetailField
                icon={<Droplets className="w-3.5 h-3.5" />}
                label="Blood Group"
                value={patient.bloodGroup}
              />
              <DetailField
                icon={<HeartPulse className="w-3.5 h-3.5" />}
                label="Marital Status"
                value={patient.maritalStatus}
              />
              <DetailField
                icon={<Briefcase className="w-3.5 h-3.5" />}
                label="Occupation"
                value={patient.occupation}
              />
              <DetailField
                icon={<Activity className="w-3.5 h-3.5" />}
                label="Total Visits"
                value={patient.totalVisits}
                accent
              />
            </div>
          </div>

          <div>
            <SectionTitle>Contact Details</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <DetailField
                icon={<Phone className="w-3.5 h-3.5" />}
                label="Phone"
                value={patient.phone}
              />
              <DetailField
                icon={<MessageSquare className="w-3.5 h-3.5" />}
                label="WhatsApp"
                value={patient.whatsapp}
              />
              <DetailField
                icon={<Mail className="w-3.5 h-3.5" />}
                label="Email"
                value={patient.email}
              />
              <DetailField
                icon={<MapPin className="w-3.5 h-3.5" />}
                label="Place"
                value={patient.place}
              />
              <DetailField
                icon={<Calendar className="w-3.5 h-3.5" />}
                label="Last Visit"
                value={formatDate(patient.lastVisit)}
              />
            </div>
            {patient.address && (
              <div className="mt-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Address
                </p>
                <p className="text-sm text-foreground">{patient.address}</p>
              </div>
            )}
          </div>

          {patient.emergencyContact && (
            <div>
              <SectionTitle>Emergency Contact</SectionTitle>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <DetailField
                  icon={<Users className="w-3.5 h-3.5" />}
                  label="Contact Name"
                  value={patient.emergencyContact.name}
                  accent
                />
                <DetailField
                  icon={<Phone className="w-3.5 h-3.5" />}
                  label="Mobile"
                  value={patient.emergencyContact.mobile}
                />
                <DetailField
                  icon={<MessageSquare className="w-3.5 h-3.5" />}
                  label="WhatsApp"
                  value={patient.emergencyContact.whatsapp}
                />
                <DetailField
                  icon={<User className="w-3.5 h-3.5" />}
                  label="Relationship"
                  value={patient.emergencyContact.relationship}
                />
              </div>
            </div>
          )}

          <div className="space-y-3">
            {patient.note && (
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Note
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  {patient.note}
                </p>
              </div>
            )}
            {patient.referralSource && (
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  How did you hear about us?
                </p>
                <p className="text-sm text-foreground">
                  {patient.referralSource}
                </p>
              </div>
            )}
            {patient.chiefComplaint && (
              <div className="p-3 rounded-xl bg-primary/5 border border-primary/15">
                <p className="text-[11px] font-medium uppercase tracking-wide text-primary/70 mb-1">
                  Chief Complaint
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  {patient.chiefComplaint}
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="glass border-white/20"
              data-ocid="patients.view-modal.close_button"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}