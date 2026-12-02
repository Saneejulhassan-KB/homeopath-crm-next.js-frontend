export type PatientStatus = "active" | "inactive";
export type AppointmentStatus =
  | "confirmed"
  | "pending"
  | "completed"
  | "cancelled";
export type PrescriptionStatus = "active" | "completed" | "stopped";
export type InvoiceStatus = "paid" | "pending" | "overdue";
export type NotificationType =
  | "appointment"
  | "payment"
  | "reminder"
  | "system"
  | "alert";
export type Role = "Main Admin" | "Doctor" | "Receptionist" | "Pharmacist";

/** Placeholder types for future API integration (demo UI only today). */
export interface AuthUser {
  id: string;
  email: string;
  role: RoleId;
  name: string;
  phone: string;
  isActive: boolean;
}

/** Staff account record for Staff Management (matches original auth staff shape). */
export interface StaffAccount {
  id: string;
  email: string;
  role: RoleId;
  name: string;
  phone: string;
  clinicIds: string[];
  permissions: { canCreateAccounts: boolean };
  isActive: boolean;
}

export interface UserRecord {
  id: string;
  prefix: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  isActive: boolean;
  allowLogin: boolean;
  username: string;
  password: string;
  role: string;
  accessLocations: string[];
  dob?: string;
  gender?: string;
  maritalStatus?: string;
  bloodGroup?: string;
  altMobile?: string;
  familyContact?: string;
  idProofName?: string;
  idProofNumber?: string;
  permanentAddress?: string;
  currentAddress?: string;
  accountHolderName?: string;
  accountNumber?: string;
  bankName?: string;
  bankCode?: string;
  branch?: string;
}

export interface UserManagementRole {
  id: string;
  name: string;
  description: string;
  accessLevel: string;
  color: string;
  isMainAdmin: boolean;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
  registrationNumber: string;
  createdAt: string;
  ownerId: string;
}

export type RoleId = "main-admin" | "doctor" | "receptionist" | "pharmacist";

export interface RoleConfig {
  id: RoleId;
  displayName: string;
  icon: string;
  color: string;
  description: string;
  gradient: string;
}

export type ModuleAccess = "full" | "view-only" | "filtered" | "none";

export interface RolePermissions {
  [module: string]: ModuleAccess;
}
export type Language = "en" | "hi" | "es" | "fr";
export type AppointmentType = "consultation" | "follow-up" | "case-taking";

export type VisitMode = "OP" | "Online";

export interface EmergencyContact {
  name: string;
  whatsapp: string;
  mobile: string;
  relationship: string;
}

export interface Patient {
  id: string;
  registrationId: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  email: string;
  phone: string;
  place: string;
  address: string;
  bloodGroup: string;
  chiefComplaint: string;
  lastVisit: string;
  createdAt: string;
  status: PatientStatus;
  totalVisits: number;
  consultationFee: number;
  avatar?: string;
  dob?: string;
  whatsapp?: string;
  maritalStatus?: "Single" | "Married" | "Divorced" | "Others";
  occupation?: string;
  note?: string;
  referralSource?: "Social Media" | "Friends" | "Website" | "Others";
  emergencyContact?: EmergencyContact;
}

export type AmountStatus = "pending" | "paid";

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  type: AppointmentType;
  visitMode: VisitMode;
  status: AppointmentStatus;
  doctor: string;
  notes: string;
  amount?: number;
  amountStatus?: AmountStatus;
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  remedy: string;
  potency: string;
  dosage: string;
  frequency: string;
  duration: string;
  caseNotes: string;
  symptoms: string[];
  status: PrescriptionStatus;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  amount: number;
  status: InvoiceStatus;
  items: InvoiceItem[];
  paymentMethod: string;
}

export interface Remedy {
  id: string;
  name: string;
  commonName: string;
  keynotes: string[];
  potencies: string[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: NotificationType;
}

export interface MonthlyData {
  month: string;
  value: number;
}

export interface Analytics {
  patientGrowth: MonthlyData[];
  revenue: MonthlyData[];
  appointmentStats: {
    confirmed: number;
    pending: number;
    completed: number;
    cancelled: number;
  };
}

export type PharmacyQueueStatus = "pending" | "confirmed";

export interface PharmacyQueueEntry {
  id: string;
  patientId: string;
  patientName: string;
  patientRegId: string;
  doctorName: string;
  date: string;
  medicines: string;
  consultationFee: number;
  medicineFee: number;
  extraMedicineFee: number;
  registrationFee: number;
  totalAmount: number;
  dueAmount: number;
  status: PharmacyQueueStatus;
  nextVisit?: string;
}
