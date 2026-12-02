import {
  addDays,
  endOfDay,
  endOfMonth,
  endOfYear,
  format,
  isWithinInterval,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfYear,
  subDays,
  subMonths,
  subYears,
} from "date-fns";
import { getDashboardDummyData } from "./dummy-data";

export type DateFilterOption =
  | "Custom Range"
  | "Next 30 Days"
  | "Next 7 Days"
  | "Tomorrow"
  | "Today"
  | "Yesterday"
  | "Last 7 Days"
  | "Last 30 Days"
  | "This Month"
  | "Last Month"
  | "This Month Last Year"
  | "This Year Last Year";

export const DATE_FILTER_OPTIONS: DateFilterOption[] = [
  "Custom Range",
  "Next 30 Days",
  "Next 7 Days",
  "Tomorrow",
  "Today",
  "Yesterday",
  "Last 7 Days",
  "Last 30 Days",
  "This Month",
  "Last Month",
  "This Month Last Year",
  "This Year Last Year",
];

export function getDateRangeForFilter(
  option: DateFilterOption,
): { from: Date; to: Date } | null {
  const now = new Date();
  const today = startOfDay(now);
  switch (option) {
    case "Today":
      return { from: today, to: endOfDay(now) };
    case "Yesterday":
      return {
        from: startOfDay(subDays(today, 1)),
        to: endOfDay(subDays(today, 1)),
      };
    case "Tomorrow":
      return {
        from: startOfDay(addDays(today, 1)),
        to: endOfDay(addDays(today, 1)),
      };
    case "Last 7 Days":
      return { from: startOfDay(subDays(today, 6)), to: endOfDay(today) };
    case "Next 7 Days":
      return { from: startOfDay(today), to: endOfDay(addDays(today, 6)) };
    case "Last 30 Days":
      return { from: startOfDay(subDays(today, 29)), to: endOfDay(today) };
    case "Next 30 Days":
      return { from: startOfDay(today), to: endOfDay(addDays(today, 29)) };
    case "This Month":
      return { from: startOfMonth(today), to: endOfMonth(today) };
    case "Last Month": {
      const lm = subMonths(today, 1);
      return { from: startOfMonth(lm), to: endOfMonth(lm) };
    }
    case "This Month Last Year": {
      const tml = subYears(today, 1);
      return { from: startOfMonth(tml), to: endOfMonth(tml) };
    }
    case "This Year Last Year": {
      const tyl = subYears(today, 1);
      return { from: startOfYear(tyl), to: endOfYear(tyl) };
    }
    case "Custom Range":
      return null;
    default:
      return null;
  }
}

export function formatDateRangeLabel(range: { from: Date; to: Date }): string {
  if (format(range.from, "yyyy-MM-dd") === format(range.to, "yyyy-MM-dd")) {
    return format(range.from, "MMM d, yyyy");
  }
  return `${format(range.from, "MMM d")} – ${format(range.to, "MMM d, yyyy")}`;
}

export function computeFilteredStats(range: { from: Date; to: Date }) {
  const { dummyAppts, dummyPatients } = getDashboardDummyData();

  const apptCount = dummyAppts.filter((a) => {
    const d = parseISO(a.date);
    return isWithinInterval(d, { start: range.from, end: range.to });
  }).length;

  const visitorCount = dummyAppts.filter((a) => {
    const d = parseISO(a.date);
    return (
      isWithinInterval(d, { start: range.from, end: range.to }) &&
      (a.status === "confirmed" || a.status === "completed")
    );
  }).length;

  const casesTaken = dummyAppts.filter((a) => {
    const d = parseISO(a.date);
    return (
      isWithinInterval(d, { start: range.from, end: range.to }) &&
      a.type === "consultation"
    );
  }).length;

  const revenue = dummyAppts
    .filter((a) => {
      const d = parseISO(a.date);
      return (
        isWithinInterval(d, { start: range.from, end: range.to }) &&
        (a.status === "confirmed" || a.status === "completed")
      );
    })
    .reduce((sum, a) => sum + a.fee, 0);

  const newRegistrations = dummyPatients.filter((p) => {
    const d = parseISO(p.createdAt);
    return isWithinInterval(d, { start: range.from, end: range.to });
  }).length;

  return {
    appointments: apptCount,
    visitors: visitorCount,
    casesTaken,
    revenue,
    newRegistrations,
  };
}