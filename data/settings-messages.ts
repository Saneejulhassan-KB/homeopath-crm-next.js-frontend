export interface MessageTemplate {
  id: string;
  label: string;
  description: string;
  placeholder: string;
}

export const MESSAGE_TEMPLATES: MessageTemplate[] = [
  {
    id: "welcome",
    label: "Welcome Message",
    description: "Sent when a patient registers",
    placeholder:
      "Welcome to {clinic_name}, {patient_name}! We're delighted to have you. Your registration is complete and we look forward to serving you.",
  },
  {
    id: "thankyou",
    label: "Thank You for Visiting",
    description: "Sent after a visit is completed",
    placeholder:
      "Dear {patient_name}, thank you for visiting {clinic_name} today. We hope you feel better soon. If you have any questions, please don't hesitate to reach out.",
  },
  {
    id: "booking",
    label: "Booking Message",
    description: "Sent when an appointment is booked",
    placeholder:
      "Hi {patient_name}, your appointment at {clinic_name} has been booked for {date} with {doctor_name}. Please arrive 10 minutes early.",
  },
  {
    id: "case-taking-reminder",
    label: "Case Taking Reminder",
    description: "Reminder for case taking",
    placeholder:
      "Reminder: {patient_name}, please complete your case taking form before your visit on {date} at {clinic_name}.",
  },
  {
    id: "booking-reminder",
    label: "Booking Reminder Before Date",
    description: "Reminder sent before appointment date",
    placeholder:
      "Hi {patient_name}, this is a friendly reminder about your upcoming appointment at {clinic_name} on {date} with {doctor_name}. We look forward to seeing you!",
  },
  {
    id: "first-followup",
    label: "First Follow Up",
    description: "First followup after a missed/overdue visit",
    placeholder:
      "Dear {patient_name}, we noticed you missed your scheduled visit on {date} at {clinic_name}. Please contact us to reschedule at your earliest convenience.",
  },
  {
    id: "second-followup",
    label: "Second Follow Up",
    description: "Second followup for overdue visits",
    placeholder:
      "Hi {patient_name}, this is our second reminder regarding your missed appointment on {date} at {clinic_name}. Your health is important to us — please book a new slot.",
  },
  {
    id: "third-followup",
    label: "Third Follow Up",
    description: "Third followup for very overdue visits",
    placeholder:
      "Dear {patient_name}, we are concerned as we haven't seen you since {date}. Please visit {clinic_name} as soon as possible or call us to discuss your care plan.",
  },
  {
    id: "cancel-manual",
    label: "Cancel / Manual Message",
    description: "Manual cancellation message",
    placeholder:
      "Hi {patient_name}, your appointment at {clinic_name} scheduled for {date} with {doctor_name} has been cancelled. Please contact us to reschedule.",
  },
];

export const PLACEHOLDER_VARIABLES = [
  "{patient_name}",
  "{clinic_name}",
  "{date}",
  "{doctor_name}",
  "{time}",
];

export function initialAutoMessages(): Record<string, string> {
  const initial: Record<string, string> = {};
  for (const m of MESSAGE_TEMPLATES) {
    initial[m.id] = m.placeholder;
  }
  return initial;
}