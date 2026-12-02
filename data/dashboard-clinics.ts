export interface DemoClinic {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
  registrationNumber: string;
}

/** Initial demo clinics for the dashboard (no persistence). */
export const DEMO_CLINICS: DemoClinic[] = [
  {
    id: "clinic-demo-1",
    name: "HomeoPath Wellness Clinic",
    address: "42 Healing Grove, MG Road",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    phone: "+91-80-4567-8901",
    email: "admin@homeopath.com",
    registrationNumber: "HCRM-2024-001",
  },
];