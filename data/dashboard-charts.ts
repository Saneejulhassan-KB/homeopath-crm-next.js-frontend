export const REVENUE_DATA = {
  "3 Months": [
    { label: "Feb", revenue: 248000 },
    { label: "Mar", revenue: 267000 },
    { label: "Apr", revenue: 284500 },
  ],
  "6 Months": [
    { label: "Nov", revenue: 198000 },
    { label: "Dec", revenue: 224000 },
    { label: "Jan", revenue: 211000 },
    { label: "Feb", revenue: 248000 },
    { label: "Mar", revenue: 267000 },
    { label: "Apr", revenue: 284500 },
  ],
  "1 Year": [
    { label: "May", revenue: 172000 },
    { label: "Jun", revenue: 185000 },
    { label: "Jul", revenue: 179000 },
    { label: "Aug", revenue: 192000 },
    { label: "Sep", revenue: 205000 },
    { label: "Oct", revenue: 188000 },
    { label: "Nov", revenue: 198000 },
    { label: "Dec", revenue: 224000 },
    { label: "Jan", revenue: 211000 },
    { label: "Feb", revenue: 248000 },
    { label: "Mar", revenue: 267000 },
    { label: "Apr", revenue: 284500 },
  ],
} as const;

export type RevenuePeriod = keyof typeof REVENUE_DATA;

export const APPT_DATA = {
  Daily: [
    { label: "9 AM", appointments: 4 },
    { label: "10 AM", appointments: 7 },
    { label: "11 AM", appointments: 5 },
    { label: "12 PM", appointments: 8 },
    { label: "2 PM", appointments: 6 },
    { label: "3 PM", appointments: 4 },
    { label: "4 PM", appointments: 3 },
    { label: "5 PM", appointments: 2 },
  ],
  Weekly: [
    { label: "Mon", appointments: 28 },
    { label: "Tue", appointments: 35 },
    { label: "Wed", appointments: 31 },
    { label: "Thu", appointments: 40 },
    { label: "Fri", appointments: 34 },
    { label: "Sat", appointments: 22 },
    { label: "Sun", appointments: 8 },
  ],
  Monthly: [
    { label: "Week 1", appointments: 120 },
    { label: "Week 2", appointments: 145 },
    { label: "Week 3", appointments: 132 },
    { label: "Week 4", appointments: 158 },
  ],
  Yearly: [
    { label: "Jan", appointments: 480 },
    { label: "Feb", appointments: 520 },
    { label: "Mar", appointments: 560 },
    { label: "Apr", appointments: 610 },
    { label: "May", appointments: 590 },
    { label: "Jun", appointments: 630 },
    { label: "Jul", appointments: 600 },
    { label: "Aug", appointments: 640 },
    { label: "Sep", appointments: 670 },
    { label: "Oct", appointments: 650 },
    { label: "Nov", appointments: 690 },
    { label: "Dec", appointments: 720 },
  ],
} as const;

export type ApptPeriod = keyof typeof APPT_DATA;

export const DOCTOR_PERFORMANCE_DATA = {
  Today: [
    { name: "Dr. Anjali Sharma", patients: 14, openCases: 3, rating: 4.9 },
    { name: "Dr. Rohan Mehta", patients: 11, openCases: 2, rating: 4.7 },
    { name: "Dr. Priya Nair", patients: 9, openCases: 4, rating: 4.8 },
    { name: "Dr. Vikram Patel", patients: 8, openCases: 1, rating: 4.6 },
    { name: "Dr. Sunita Joshi", patients: 7, openCases: 2, rating: 4.5 },
  ],
  Week: [
    { name: "Dr. Anjali Sharma", patients: 68, openCases: 5, rating: 4.9 },
    { name: "Dr. Rohan Mehta", patients: 54, openCases: 4, rating: 4.7 },
    { name: "Dr. Priya Nair", patients: 49, openCases: 6, rating: 4.8 },
    { name: "Dr. Vikram Patel", patients: 42, openCases: 3, rating: 4.6 },
    { name: "Dr. Sunita Joshi", patients: 38, openCases: 4, rating: 4.5 },
  ],
  Month: [
    { name: "Dr. Anjali Sharma", patients: 280, openCases: 12, rating: 4.9 },
    { name: "Dr. Rohan Mehta", patients: 235, openCases: 9, rating: 4.7 },
    { name: "Dr. Priya Nair", patients: 210, openCases: 14, rating: 4.8 },
    { name: "Dr. Vikram Patel", patients: 195, openCases: 7, rating: 4.6 },
    { name: "Dr. Sunita Joshi", patients: 178, openCases: 10, rating: 4.5 },
  ],
  Year: [
    { name: "Dr. Anjali Sharma", patients: 3240, openCases: 45, rating: 4.9 },
    { name: "Dr. Rohan Mehta", patients: 2890, openCases: 38, rating: 4.7 },
    { name: "Dr. Priya Nair", patients: 2650, openCases: 52, rating: 4.8 },
    { name: "Dr. Vikram Patel", patients: 2410, openCases: 29, rating: 4.6 },
    { name: "Dr. Sunita Joshi", patients: 2180, openCases: 35, rating: 4.5 },
  ],
} as const;

export type DoctorPeriod = keyof typeof DOCTOR_PERFORMANCE_DATA;

/** Per-clinic mock stats when switching clinics (indices 0–2). */
export const CLINIC_STATS: Record<
  number,
  { patients: string; revenue: string; appts: number; doctors: number }
> = {
  0: { patients: "1,247", revenue: "₹2,84,500", appts: 34, doctors: 6 },
  1: { patients: "873", revenue: "₹1,94,200", appts: 21, doctors: 4 },
  2: { patients: "512", revenue: "₹98,700", appts: 14, doctors: 3 },
};