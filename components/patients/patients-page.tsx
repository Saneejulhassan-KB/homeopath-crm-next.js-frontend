"use client";

import { PatientAvatar } from "@/components/patients/patient-avatar";
import { PatientModal } from "@/components/patients/patient-modal";
import { ViewPatientModal } from "@/components/patients/view-patient-modal";
import { Button } from "@/components/ui/button";
import type { Column } from "@/components/ui/data-table";
import { DataTable } from "@/components/ui/data-table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PageHeader } from "@/components/ui/page-header";
import { patients as mockPatients } from "@/data/patients";
import { formatDate } from "@/lib/formatters";
import type { Patient } from "@/types";
import { Eye, MapPin, Pencil, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

export function PatientsPageClient() {
  const router = useRouter();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editPatient, setEditPatient] = useState<Patient | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewPatient, setViewPatient] = useState<Patient | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPatients(mockPatients);
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const addPatient = useCallback((patient: Omit<Patient, "id">) => {
    const newPatient: Patient = {
      ...patient,
      id: `p${Date.now()}`,
    };
    setPatients((prev) => [newPatient, ...prev]);
  }, []);

  const updatePatient = useCallback((id: string, updates: Partial<Patient>) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    );
  }, []);

  const deletePatient = useCallback((id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const columns: Column<Patient>[] = useMemo(
    () => [
      {
        key: "registrationId",
        header: "Reg. ID",
        sortable: true,
        cell: (row) => (
          <span className="text-xs font-mono font-semibold text-primary/80 bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
            {row.registrationId}
          </span>
        ),
      },
      {
        key: "name",
        header: "Patient",
        sortable: true,
        cell: (row) => (
          <div className="flex items-center gap-3">
            <PatientAvatar name={row.name} />
            <div className="min-w-0">
              <p className="font-medium text-foreground truncate">{row.name}</p>
              <p className="text-xs text-muted-foreground">{row.bloodGroup}</p>
            </div>
          </div>
        ),
      },
      {
        key: "age",
        header: "Age / Gender",
        sortable: true,
        cell: (row) => (
          <div>
            <p className="text-foreground">{row.age} yrs</p>
            <p className="text-xs text-muted-foreground">{row.gender}</p>
          </div>
        ),
      },
      {
        key: "phone",
        header: "Phone",
        cell: (row) => (
          <span className="text-sm font-mono text-muted-foreground">
            {row.phone}
          </span>
        ),
      },
      {
        key: "place",
        header: "Place",
        sortable: true,
        cell: (row) => (
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <span className="text-sm text-muted-foreground">{row.place}</span>
          </div>
        ),
      },
      {
        key: "lastVisit",
        header: "Last Visit",
        sortable: true,
        cell: (row) => (
          <span className="text-sm text-muted-foreground">
            {formatDate(row.lastVisit)}
          </span>
        ),
      },
      {
        key: "totalVisits",
        header: "Visits",
        sortable: true,
        align: "right",
        cell: (row) => (
          <span className="font-semibold text-foreground tabular-nums">
            {row.totalVisits}
          </span>
        ),
      },
      {
        key: "id",
        header: "Actions",
        align: "right",
        cell: (row) => (
          <div className="flex items-center justify-end gap-1">
            <button
              type="button"
              aria-label="View patient"
              data-ocid={`patients.view_button.${row.registrationId}`}
              onClick={(e) => {
                e.stopPropagation();
                setViewPatient(row);
                setViewModalOpen(true);
              }}
              className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors duration-150"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Edit patient"
              data-ocid={`patients.edit_button.${row.registrationId}`}
              onClick={(e) => {
                e.stopPropagation();
                setEditPatient(row);
                setEditModalOpen(true);
              }}
              className="p-1.5 rounded-md text-muted-foreground hover:text-amber-500 hover:bg-amber-500/10 transition-colors duration-150"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Delete patient"
              data-ocid={`patients.delete_button.${row.registrationId}`}
              onClick={(e) => {
                e.stopPropagation();
                setDeleteTarget(row);
                setDeleteDialogOpen(true);
              }}
              className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors duration-150"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ),
      },
    ],
    [],
  );

  const handleAdd = (data: Omit<Patient, "id">) => {
    addPatient(data);
    setModalOpen(false);
    toast.success("Patient added successfully");
  };

  const handleEdit = (data: Omit<Patient, "id">) => {
    if (editPatient) {
      updatePatient(editPatient.id, data);
    }
    setEditModalOpen(false);
    setEditPatient(null);
    toast.success("Patient updated successfully");
  };

  const handleDelete = () => {
    if (deleteTarget) {
      deletePatient(deleteTarget.id);
    }
    setDeleteDialogOpen(false);
    setDeleteTarget(null);
    toast.success("Patient removed successfully");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
      data-ocid="patients-page"
    >
      <PageHeader
        title="Patients"
        description="Manage patient records, case histories, and contact information."
        breadcrumb={[{ label: "Dashboard", href: "/" }, { label: "Patients" }]}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <DataTable<Patient & Record<string, unknown>>
          columns={columns as Column<Patient & Record<string, unknown>>[]}
          data={patients as (Patient & Record<string, unknown>)[]}
          isLoading={isLoading}
          searchPlaceholder="Search by name, ID, phone, place, gender…"
          searchKeys={[
            "name",
            "registrationId",
            "phone",
            "place",
            "gender",
            "age",
            "lastVisit",
          ]}
          onRowClick={(row) => router.push(`/patients/${row.id as string}`)}
          pageSize={10}
          emptyMessage="No patients found. Add your first patient to get started."
        />
      </motion.div>

      <PatientModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleAdd}
        mode="add"
      />

      <PatientModal
        key={editPatient?.id ?? "edit"}
        open={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setEditPatient(null);
        }}
        patient={editPatient}
        onSave={handleEdit}
        mode="edit"
      />

      <ViewPatientModal
        open={viewModalOpen}
        onClose={() => {
          setViewModalOpen(false);
          setViewPatient(null);
        }}
        patient={viewPatient}
      />

      <Dialog
        open={deleteDialogOpen}
        onOpenChange={(o) => !o && setDeleteDialogOpen(false)}
      >
        <DialogContent className="max-w-sm glass-card">
          <DialogHeader>
            <DialogTitle className="font-display text-lg">
              Remove Patient
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to remove{" "}
            <span className="font-semibold text-foreground">
              {deleteTarget?.name}
            </span>
            ? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              className="glass"
              data-ocid="patients.delete-dialog.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              data-ocid="patients.delete-dialog.confirm_button"
            >
              Remove
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}