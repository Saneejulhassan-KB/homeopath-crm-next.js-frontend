"use client";

import { AppointmentCalendar } from "@/components/appointments/appointment-calendar";
import { AppointmentDetailModal } from "@/components/appointments/appointment-detail-modal";
import { AppointmentsTable } from "@/components/appointments/appointments-table";
import {
  BookAppointmentModal,
  type BookForm,
} from "@/components/appointments/book-appointment-modal";
import {
  NewRegistrationModal,
  type RegistrationForm,
} from "@/components/appointments/new-registration-modal";
import { RescheduleModal } from "@/components/appointments/reschedule-modal";
import { PageHeader } from "@/components/ui/page-header";
import { appointments as mockAppointments } from "@/data/appointments";
import { patients } from "@/data/patients";
import type { Appointment, Patient } from "@/types";
import {
  addMonths,
  format,
  isSameDay,
  subMonths,
} from "date-fns";
import { Plus, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

export function AppointmentsPageClient() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 3, 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [search, setSearch] = useState("");
  const [doctorFilter, setDoctorFilter] = useState<string>("all");
  const [showBook, setShowBook] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [detailAppt, setDetailAppt] = useState<Appointment | null>(null);
  const [rescheduleAppt, setRescheduleAppt] = useState<Appointment | null>(
    null,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setAppointments(mockAppointments);
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const addAppointment = useCallback((appointment: Omit<Appointment, "id">) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: `a${Date.now()}`,
    };
    setAppointments((prev) => [newAppointment, ...prev]);
  }, []);

  const updateAppointment = useCallback(
    (id: string, updates: Partial<Appointment>) => {
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, ...updates } : a)),
      );
    },
    [],
  );

  const handleSelectDate = useCallback((day: Date) => {
    setSelectedDate((prev) => (prev && isSameDay(prev, day) ? null : day));
  }, []);

  const filteredAppointments = useMemo(() => {
    let list = [...appointments];
    if (selectedDate) {
      const key = format(selectedDate, "yyyy-MM-dd");
      list = list.filter((a) => a.date === key);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((a) => a.patientName.toLowerCase().includes(q));
    }
    if (doctorFilter !== "all") {
      list = list.filter((a) => a.doctor === doctorFilter);
    }
    return list.sort((a, b) => {
      const d = a.date.localeCompare(b.date);
      if (d !== 0) return d;
      return a.time.localeCompare(b.time);
    });
  }, [appointments, selectedDate, search, doctorFilter]);

  function handleBook(form: BookForm) {
    const patient = patients.find((p) => p.id === form.patientId);
    if (!patient) return;
    addAppointment({
      patientId: form.patientId,
      patientName: patient.name,
      date: form.date,
      time: form.time,
      type: form.type,
      visitMode: form.visitMode,
      status: "confirmed",
      doctor: form.doctor,
      notes: form.notes,
    });
    toast.success("Appointment booked!");
    setShowBook(false);
  }

  function handleCancel(id: string) {
    updateAppointment(id, { status: "cancelled" });
    toast.success("Appointment cancelled.");
  }

  function handleRegistration(data: RegistrationForm) {
    const regId = `REG-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    const age = data.dob
      ? Math.floor(
          (Date.now() - new Date(data.dob).getTime()) /
            (365.25 * 24 * 60 * 60 * 1000),
        )
      : 30;
    const _patient: Omit<Patient, "id"> = {
      registrationId: regId,
      name: data.fullName,
      age,
      gender: data.gender,
      email: data.email,
      phone: data.phone,
      place: data.address.split(",").pop()?.trim() ?? "",
      address: data.address,
      bloodGroup: "O+",
      chiefComplaint: data.note || "",
      lastVisit: format(new Date(), "yyyy-MM-dd"),
      createdAt: format(new Date(), "yyyy-MM-dd"),
      status: "active",
      totalVisits: 0,
      consultationFee: 800,
      dob: data.dob,
      whatsapp: data.whatsapp,
      maritalStatus: data.maritalStatus,
      occupation: data.occupation,
      note: data.note,
      referralSource: data.referralSource,
      emergencyContact: data.emergencyContact,
    };
    void _patient;
    toast.success(`Patient registered successfully! ID: ${regId}`);
    setShowRegistration(false);
  }

  return (
    <div className="space-y-6" data-ocid="appointments-page">
      <PageHeader
        title="Appointments"
        description="Schedule, confirm, and manage all clinic appointments."
        breadcrumb={[
          { label: "Dashboard", href: "/" },
          { label: "Appointments" },
        ]}
        actions={[
          {
            label: "New Registration",
            icon: <UserPlus className="h-4 w-4" />,
            onClick: () => setShowRegistration(true),
            variant: "outline" as const,
          },
          {
            label: "Book Appointment",
            icon: <Plus className="h-4 w-4" />,
            onClick: () => setShowBook(true),
            variant: "default" as const,
          },
        ]}
      />

      <AppointmentCalendar
        currentMonth={currentMonth}
        appointments={appointments}
        selectedDate={selectedDate}
        onSelectDate={handleSelectDate}
        onPrev={() => setCurrentMonth((m) => subMonths(m, 1))}
        onNext={() => setCurrentMonth((m) => addMonths(m, 1))}
      />

      <AppointmentsTable
        appointments={appointments}
        filteredAppointments={filteredAppointments}
        isLoading={isLoading}
        selectedDate={selectedDate}
        search={search}
        doctorFilter={doctorFilter}
        onSearchChange={setSearch}
        onDoctorFilterChange={(value) => setDoctorFilter(value)}
        onClearDateFilter={() => setSelectedDate(null)}
        onRowClick={(patientId) => router.push(`/patients/${patientId}`)}
        onView={setDetailAppt}
        onEdit={setRescheduleAppt}
        onCancel={handleCancel}
      />

      <BookAppointmentModal
        open={showBook}
        onClose={() => setShowBook(false)}
        onSubmit={handleBook}
        initialDate={
          selectedDate ? format(selectedDate, "yyyy-MM-dd") : undefined
        }
      />

      <AppointmentDetailModal
        appointment={detailAppt}
        onClose={() => setDetailAppt(null)}
        onCancel={handleCancel}
        onEdit={(appt) => setRescheduleAppt(appt)}
      />

      <RescheduleModal
        appointment={rescheduleAppt}
        onClose={() => setRescheduleAppt(null)}
        onSave={(id, updates) => updateAppointment(id, updates)}
      />

      <NewRegistrationModal
        open={showRegistration}
        onClose={() => setShowRegistration(false)}
        onSubmit={handleRegistration}
      />
    </div>
  );
}