import type { PharmacyQueueEntry } from "@/types";

/** Demo queue entries mirroring the original Caffeine pharmacy store seed data. */
export const initialPharmacyQueue: PharmacyQueueEntry[] = [
  {
    id: "pq-demo-1",
    patientId: "p-001",
    patientName: "Arjun Mehta",
    patientRegId: "HOM-0001",
    doctorName: "Dr. Priya Sharma",
    date: "2026-12-01T07:30:00.000Z",
    medicines:
      "<p><strong>Nux Vomica 30C</strong> — 3 doses daily after meals<br/><strong>Sulphur 200C</strong> — 1 dose weekly</p>",
    consultationFee: 500,
    medicineFee: 350,
    extraMedicineFee: 100,
    registrationFee: 200,
    totalAmount: 1150,
    dueAmount: 300,
    status: "pending",
  },
  {
    id: "pq-demo-2",
    patientId: "p-002",
    patientName: "Kavya Nair",
    patientRegId: "HOM-0002",
    doctorName: "Dr. Rajan Pillai",
    date: "2026-12-01T09:45:00.000Z",
    medicines:
      "<p><strong>Arsenicum Album 30C</strong> — 2 doses daily<br/><strong>Pulsatilla 200C</strong> — 1 dose at night</p>",
    consultationFee: 500,
    medicineFee: 280,
    extraMedicineFee: 0,
    registrationFee: 0,
    totalAmount: 780,
    dueAmount: 0,
    status: "pending",
  },
];