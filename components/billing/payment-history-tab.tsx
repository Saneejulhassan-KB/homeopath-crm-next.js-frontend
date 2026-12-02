"use client";

import {
  APRIL_2026,
  invoiceNumber,
  paymentMethodColor,
  thisMonthPaid,
} from "@/components/billing/billing-helpers";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusBadge } from "@/components/ui/status-badge";
import { invoices as seedInvoices } from "@/data/billing";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { CreditCard } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

const payments = seedInvoices
  .filter((inv) => inv.status === "paid")
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export function PaymentHistoryTab() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [methodFilter, setMethodFilter] = useState("all");

  const filtered = useMemo(() => {
    return payments.filter((inv) => {
      const matchMethod =
        methodFilter === "all" ||
        inv.paymentMethod.toLowerCase().includes(methodFilter.toLowerCase());
      return matchMethod;
    });
  }, [methodFilter]);

  const totalThisMonth = thisMonthPaid(payments);

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-5 flex items-center gap-4"
      >
        <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20">
          <CreditCard className="w-5 h-5 text-green-400" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">
            Total Payments — April 2026
          </p>
          <p className="text-2xl font-display font-bold text-foreground">
            {formatCurrency(totalThisMonth)}
          </p>
        </div>
        <div className="ml-auto text-right hidden sm:block">
          <p className="text-xs text-muted-foreground">Transactions</p>
          <p className="text-lg font-semibold text-foreground">
            {payments.filter((p) => p.date.startsWith(APRIL_2026)).length}
          </p>
        </div>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 flex-1">
          <Input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            placeholder="From date"
            className="glass border-white/10 text-sm"
            data-ocid="payment-date-from"
          />
          <span className="text-muted-foreground text-sm">–</span>
          <Input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            placeholder="To date"
            className="glass border-white/10 text-sm"
            data-ocid="payment-date-to"
          />
        </div>
        <Select value={methodFilter} onValueChange={setMethodFilter}>
          <SelectTrigger
            className="w-full sm:w-44 glass border-white/10"
            data-ocid="payment-method-filter"
          >
            <SelectValue placeholder="All Methods" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Methods</SelectItem>
            <SelectItem value="upi">UPI</SelectItem>
            <SelectItem value="cash">Cash</SelectItem>
            <SelectItem value="credit">Credit Card</SelectItem>
            <SelectItem value="bank">Bank Transfer</SelectItem>
            <SelectItem value="stripe">Stripe</SelectItem>
            <SelectItem value="paypal">PayPal</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-muted-foreground uppercase tracking-wide">
                <th className="text-left px-5 py-4 font-medium">Date</th>
                <th className="text-left px-5 py-4 font-medium">Patient</th>
                <th className="text-left px-5 py-4 font-medium hidden sm:table-cell">
                  Invoice #
                </th>
                <th className="text-right px-5 py-4 font-medium">Amount</th>
                <th className="text-center px-5 py-4 font-medium hidden md:table-cell">
                  Method
                </th>
                <th className="text-center px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv, i) => (
                <motion.tr
                  key={inv.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-smooth"
                  data-ocid={`payment-row-${inv.id}`}
                >
                  <td className="px-5 py-4 text-muted-foreground text-xs">
                    {formatDate(inv.date)}
                  </td>
                  <td className="px-5 py-4 font-medium text-foreground">
                    {inv.patientName}
                  </td>
                  <td className="px-5 py-4 hidden sm:table-cell">
                    <span className="font-mono text-xs text-primary">
                      {invoiceNumber(inv.id)}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right font-semibold tabular-nums">
                    {formatCurrency(inv.amount)}
                  </td>
                  <td className="px-5 py-4 text-center hidden md:table-cell">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${paymentMethodColor(inv.paymentMethod)}`}
                    >
                      {inv.paymentMethod}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <StatusBadge status="paid" />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}