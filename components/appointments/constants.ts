import type {
  AmountStatus,
  AppointmentStatus,
  AppointmentType,
  VisitMode,
} from "@/types";

export type DisplayStatus = "pending" | "completed" | "cancelled";

export const DISPLAY_STATUS_STYLE: Record<DisplayStatus, string> = {
  pending: "bg-yellow-500/15 text-yellow-500 border border-yellow-500/25",
  completed: "bg-zinc-500/15 text-zinc-400 border border-zinc-500/25",
  cancelled: "bg-red-500/15 text-red-400 border border-red-500/25",
};

export const DISPLAY_STATUS_DOT: Record<DisplayStatus, string> = {
  pending: "bg-yellow-400",
  completed: "bg-zinc-400",
  cancelled: "bg-red-400",
};

export const CALENDAR_DOT: Record<AppointmentStatus, string> = {
  confirmed: "bg-emerald-400",
  pending: "bg-yellow-400",
  completed: "bg-zinc-400",
  cancelled: "bg-red-400",
};

export function toDisplayStatus(s: AppointmentStatus): DisplayStatus {
  if (s === "confirmed") return "pending";
  return s as DisplayStatus;
}

export const AMOUNT_STATUS_STYLE: Record<AmountStatus, string> = {
  pending: "bg-amber-500/15 text-amber-500 border border-amber-500/25",
  paid: "bg-emerald-500/15 text-emerald-500 border border-emerald-500/25",
};

export const TYPE_LABELS: Record<AppointmentType, string> = {
  consultation: "Consultation",
  "follow-up": "Follow-up",
  "case-taking": "Case Taking",
};

export const VISIT_MODE_STYLE: Record<VisitMode, string> = {
  OP: "bg-blue-500/15 text-blue-400 border border-blue-500/20",
  Online: "bg-violet-500/15 text-violet-400 border border-violet-500/20",
};

export const DOCTORS = ["Dr. Meera Joshi", "Dr. Anand Verma"] as const;