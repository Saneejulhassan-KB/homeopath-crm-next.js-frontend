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
import { UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export interface RegistrationForm {
  fullName: string;
  dob: string;
  gender: "Male" | "Female" | "Other";
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  maritalStatus: "Single" | "Married" | "Divorced" | "Others";
  occupation: string;
  note: string;
  referralSource: "Social Media" | "Friends" | "Website" | "Others";
  emergencyContact: {
    name: string;
    whatsapp: string;
    mobile: string;
    relationship: string;
  };
}

const DEFAULT_REGISTRATION: RegistrationForm = {
  fullName: "",
  dob: "",
  gender: "Male",
  address: "",
  phone: "",
  whatsapp: "",
  email: "",
  maritalStatus: "Single",
  occupation: "",
  note: "",
  referralSource: "Social Media",
  emergencyContact: {
    name: "",
    whatsapp: "",
    mobile: "",
    relationship: "",
  },
};

interface NewRegistrationModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: RegistrationForm) => void;
}

export function NewRegistrationModal({
  open,
  onClose,
  onSubmit,
}: NewRegistrationModalProps) {
  const [form, setForm] = useState<RegistrationForm>(DEFAULT_REGISTRATION);

  const set = <K extends keyof RegistrationForm>(
    key: K,
    value: RegistrationForm[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const setEmergency = <K extends keyof RegistrationForm["emergencyContact"]>(
    key: K,
    value: RegistrationForm["emergencyContact"][K],
  ) =>
    setForm((prev) => ({
      ...prev,
      emergencyContact: { ...prev.emergencyContact, [key]: value },
    }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.fullName.trim()) {
      toast.error("Full name is required");
      return;
    }
    if (!form.phone.trim()) {
      toast.error("Phone number is required");
      return;
    }
    onSubmit(form);
    setForm(DEFAULT_REGISTRATION);
  }

  function handleClose() {
    setForm(DEFAULT_REGISTRATION);
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="max-w-2xl glass max-h-[90vh] overflow-y-auto"
        data-ocid="new-registration-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-primary" />
            New Patient Registration
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 mt-2">
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Personal Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="reg-fullname">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="reg-fullname"
                  placeholder="Enter full name"
                  value={form.fullName}
                  onChange={(e) => set("fullName", e.target.value)}
                  data-ocid="reg-fullname-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-dob">Date of Birth</Label>
                <Input
                  id="reg-dob"
                  type="date"
                  value={form.dob}
                  onChange={(e) => set("dob", e.target.value)}
                  data-ocid="reg-dob-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Gender</Label>
                <Select
                  value={form.gender}
                  onValueChange={(v) =>
                    set("gender", v as RegistrationForm["gender"])
                  }
                >
                  <SelectTrigger data-ocid="reg-gender-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={form.maritalStatus}
                  onValueChange={(v) =>
                    set("maritalStatus", v as RegistrationForm["maritalStatus"])
                  }
                >
                  <SelectTrigger data-ocid="reg-status-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Single">Single</SelectItem>
                    <SelectItem value="Married">Married</SelectItem>
                    <SelectItem value="Divorced">Divorced</SelectItem>
                    <SelectItem value="Others">Others</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-address">Address</Label>
              <Textarea
                id="reg-address"
                placeholder="Enter full address"
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                rows={2}
                data-ocid="reg-address-input"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Contact Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="reg-phone">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="reg-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  data-ocid="reg-phone-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-whatsapp">WhatsApp Number</Label>
                <Input
                  id="reg-whatsapp"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.whatsapp}
                  onChange={(e) => set("whatsapp", e.target.value)}
                  data-ocid="reg-whatsapp-input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reg-email">Email</Label>
              <Input
                id="reg-email"
                type="email"
                placeholder="patient@example.com"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                data-ocid="reg-email-input"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Additional Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="reg-occupation">Occupation</Label>
                <Input
                  id="reg-occupation"
                  placeholder="e.g. Teacher, Engineer"
                  value={form.occupation}
                  onChange={(e) => set("occupation", e.target.value)}
                  data-ocid="reg-occupation-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>How did you hear about us?</Label>
                <Select
                  value={form.referralSource}
                  onValueChange={(v) =>
                    set(
                      "referralSource",
                      v as RegistrationForm["referralSource"],
                    )
                  }
                >
                  <SelectTrigger data-ocid="reg-referral-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Social Media">Social Media</SelectItem>
                    <SelectItem value="Friends">Friends</SelectItem>
                    <SelectItem value="Website">Website</SelectItem>
                    <SelectItem value="Others">Others</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reg-note">Note / Problem Description</Label>
              <Textarea
                id="reg-note"
                placeholder="Describe the patient's problem or any notes..."
                value={form.note}
                onChange={(e) => set("note", e.target.value)}
                rows={3}
                data-ocid="reg-note-input"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Emergency Contact
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="reg-ec-name">Contact Name</Label>
                <Input
                  id="reg-ec-name"
                  placeholder="Emergency contact name"
                  value={form.emergencyContact.name}
                  onChange={(e) => setEmergency("name", e.target.value)}
                  data-ocid="reg-ec-name-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-ec-relationship">Relationship</Label>
                <Input
                  id="reg-ec-relationship"
                  placeholder="e.g. Father, Spouse"
                  value={form.emergencyContact.relationship}
                  onChange={(e) => setEmergency("relationship", e.target.value)}
                  data-ocid="reg-ec-relationship-input"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="reg-ec-mobile">Mobile Number</Label>
                <Input
                  id="reg-ec-mobile"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.emergencyContact.mobile}
                  onChange={(e) => setEmergency("mobile", e.target.value)}
                  data-ocid="reg-ec-mobile-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-ec-whatsapp">WhatsApp Number</Label>
                <Input
                  id="reg-ec-whatsapp"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.emergencyContact.whatsapp}
                  onChange={(e) => setEmergency("whatsapp", e.target.value)}
                  data-ocid="reg-ec-whatsapp-input"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" data-ocid="reg-submit-btn">
              Register Patient
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}