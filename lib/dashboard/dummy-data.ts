import { addDays, format } from "date-fns";

interface DummyAppointment {
  id: string;
  patientId: string;
  date: string;
  status: "confirmed" | "completed" | "pending" | "cancelled";
  type: "consultation" | "follow-up" | "check-up";
  fee: number;
}

interface DummyPatient {
  id: string;
  createdAt: string;
  consultationFee: number;
}

/** Deterministic PRNG so SSR and client agree. */
function createSeededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function generateDummyData() {
  const rand = createSeededRandom(42);
  const dummyAppts: DummyAppointment[] = [];
  const dummyPatients: DummyPatient[] = [];

  const statuses: DummyAppointment["status"][] = [
    "confirmed",
    "completed",
    "pending",
    "cancelled",
  ];
  const types: DummyAppointment["type"][] = [
    "consultation",
    "follow-up",
    "check-up",
  ];

  const today = new Date();
  for (let d = -730; d <= 60; d++) {
    const date = format(addDays(today, d), "yyyy-MM-dd");
    const dayOfWeek = addDays(today, d).getDay();
    const baseCount = dayOfWeek === 0 || dayOfWeek === 6 ? 3 : 8;
    const count = baseCount + Math.floor(rand() * 5);

    for (let i = 0; i < count; i++) {
      const status = statuses[Math.floor(rand() * statuses.length)];
      const type = types[Math.floor(rand() * types.length)];
      const fee = 300 + Math.floor(rand() * 1200);
      dummyAppts.push({
        id: `da-${d}-${i}`,
        patientId: `p-${Math.floor(rand() * 2000)}`,
        date,
        status,
        type,
        fee,
      });
    }
  }

  for (let d = -730; d <= 30; d++) {
    const date = format(addDays(today, d), "yyyy-MM-dd");
    const regCount = Math.floor(rand() * 5);
    for (let i = 0; i < regCount; i++) {
      dummyPatients.push({
        id: `dp-${d}-${i}`,
        createdAt: date,
        consultationFee: 300 + Math.floor(rand() * 1200),
      });
    }
  }

  return { dummyAppts, dummyPatients };
}

let cache: ReturnType<typeof generateDummyData> | null = null;

export function getDashboardDummyData() {
  if (!cache) {
    cache = generateDummyData();
  }
  return cache;
}