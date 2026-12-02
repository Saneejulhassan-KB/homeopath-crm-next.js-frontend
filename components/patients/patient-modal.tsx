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
import type { Patient, PatientStatus } from "@/types";
import { useState } from "react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

export const defaultPatientForm: Omit<Patient, "id"> = {
  registrationId: "",
  name: "",
  age: 0,
  gender: "Male",
  email: "",
  phone: "",
  place: "",
  address: "",
  bloodGroup: "O+",
  chiefComplaint: "",
  lastVisit: new Date().toISOString().split("T")[0],
  createdAt: new Date().toISOString().split("T")[0],
  status: "active",
  totalVisits: 0,
  consultationFee: 800,
};

interface PatientFormData {
  name: string;
  age: string;
  gender: "Male" | "Female" | "Other";
  email: string;
  phone: string;
  address: string;
  bloodGroup: string;
  chiefComplaint: string;
  consultationFee: string;
  status: PatientStatus;
}

interface PatientModalProps {
  open: boolean;
  onClose: () => void;
  patient?: Patient | null;
  onSave: (data: Omit<Patient, "id">) => void;
  mode: "add" | "edit";
}

export function PatientModal({
  open,
  onClose,
  patient,
  onSave,
  mode,
}: PatientModalProps) {
  const [form, setForm] = useState<PatientFormData>(() => ({
    name: patient?.name ?? "",
    age: patient?.age ? String(patient.age) : "",
    gender: patient?.gender ?? "Male",
    email: patient?.email ?? "",
    phone: patient?.phone ?? "",
    address: patient?.address ?? "",
    bloodGroup: patient?.bloodGroup ?? "O+",
    chiefComplaint: patient?.chiefComplaint ?? "",
    consultationFee: patient?.consultationFee
      ? String(patient.consultationFee)
      : "800",
    status: patient?.status ?? "active",
  }));
  const [errors, setErrors] = useState<
    Partial<Record<keyof PatientFormData, string>>
  >({});

  const validate = (): boolean => {
    const e: Partial<Record<keyof PatientFormData, string>> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.age || Number(form.age) <= 0) e.age = "Valid age required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Valid email required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      ...defaultPatientForm,
      name: form.name.trim(),
      age: Number(form.age),
      gender: form.gender,
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      bloodGroup: form.bloodGroup,
      chiefComplaint: form.chiefComplaint.trim(),
      consultationFee: Number(form.consultationFee) || 800,
      status: form.status,
      lastVisit: patient?.lastVisit ?? new Date().toISOString().split("T")[0],
      totalVisits: patient?.totalVisits ?? 0,
    });
  };

  const set = <K extends keyof PatientFormData>(
    k: K,
    v: PatientFormData[K],
  ) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glass-card">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {mode === "add" ? "Add New Patient" : "Edit Patient"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="e.g. Priya Nair"
                className="glass border-white/10 bg-white/5"
                data-ocid="patient-form-name"
              />
              {errors.name && (
                <p className="text-destructive text-xs">{errors.name}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                type="number"
                value={form.age}
                onChange={(e) => set("age", e.target.value)}
                min={1}
                max={120}
                placeholder="e.g. 35"
                className="glass border-white/10 bg-white/5"
                data-ocid="patient-form-age"
              />
              {errors.age && (
                <p className="text-destructive text-xs">{errors.age}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>Gender</Label>
              <Select
                value={form.gender}
                onValueChange={(v) =>
                  set("gender", v as "Male" | "Female" | "Other")
                }
              >
                <SelectTrigger
                  className="glass border-white/10 bg-white/5"
                  data-ocid="patient-form-gender"
                >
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
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="patient@email.com"
                className="glass border-white/10 bg-white/5"
                data-ocid="patient-form-email"
              />
              {errors.email && (
                <p className="text-destructive text-xs">{errors.email}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="+91 98765 43210"
                className="glass border-white/10 bg-white/5"
                data-ocid="patient-form-phone"
              />
              {errors.phone && (
                <p className="text-destructive text-xs">{errors.phone}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>Blood Group</Label>
              <Select
                value={form.bloodGroup}
                onValueChange={(v) => set("bloodGroup", v)}
              >
                <SelectTrigger
                  className="glass border-white/10 bg-white/5"
                  data-ocid="patient-form-blood-group"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BLOOD_GROUPS.map((bg) => (
                    <SelectItem key={bg} value={bg}>
                      {bg}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="fee">Consultation Fee (₹)</Label>
              <Input
                id="fee"
                type="number"
                value={form.consultationFee}
                onChange={(e) => set("consultationFee", e.target.value)}
                placeholder="800"
                className="glass border-white/10 bg-white/5"
                data-ocid="patient-form-fee"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                placeholder="Full address"
                className="glass border-white/10 bg-white/5"
                data-ocid="patient-form-address"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="complaint">Chief Complaint</Label>
              <Textarea
                id="complaint"
                value={form.chiefComplaint}
                onChange={(e) => set("chiefComplaint", e.target.value)}
                placeholder="Primary reason for visit and key symptoms…"
                rows={3}
                className="glass border-white/10 bg-white/5 resize-none"
                data-ocid="patient-form-complaint"
              />
            </div>

            {mode === "edit" && (
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => set("status", v as PatientStatus)}
                >
                  <SelectTrigger
                    className="glass border-white/10 bg-white/5"
                    data-ocid="patient-form-status"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="glass"
              data-ocid="patient-form-cancel"
            >
              Cancel
            </Button>
            <Button type="submit" data-ocid="patient-form-submit">
              {mode === "add" ? "Add Patient" : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}