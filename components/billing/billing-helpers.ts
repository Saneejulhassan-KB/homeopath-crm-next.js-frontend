import type { Invoice } from "@/types";

export const APRIL_2026 = "2026-04";

export function thisMonthPaid(list: Invoice[]) {
  return list
    .filter((inv) => inv.status === "paid" && inv.date.startsWith(APRIL_2026))
    .reduce((s, inv) => s + inv.amount, 0);
}

export function paymentMethodColor(method: string) {
  const m = method.toLowerCase();
  if (m === "cash") return "bg-green-500/10 text-green-400 border-green-500/20";
  if (m.includes("credit") || m.includes("card"))
    return "bg-blue-500/10 text-blue-400 border-blue-500/20";
  if (m === "upi")
    return "bg-purple-500/10 text-purple-400 border-purple-500/20";
  if (m === "stripe" || m === "paypal")
    return "bg-primary/10 text-primary border-primary/20";
  return "bg-muted/50 text-muted-foreground border-border";
}

export function invoiceNumber(id: string) {
  return `INV-${id.replace("inv", "").padStart(3, "0")}`;
}