"use client";

import { InvoiceModal } from "@/components/billing/invoice-modal";
import {
  invoiceNumber,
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
import type { Invoice, InvoiceStatus } from "@/types";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Eye,
  Search,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

export function InvoicesTab() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Invoice | null>(null);

  const filtered = useMemo(() => {
    return seedInvoices.filter((inv) => {
      const matchesSearch = inv.patientName
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const outstanding = seedInvoices
    .filter((i) => i.status === "pending")
    .reduce((s, i) => s + i.amount, 0);
  const overdue = seedInvoices
    .filter((i) => i.status === "overdue")
    .reduce((s, i) => s + i.amount, 0);
  const overdueCount = seedInvoices.filter((i) => i.status === "overdue").length;
  const collected = thisMonthPaid(seedInvoices);

  const summaryCards = [
    {
      label: "Total Outstanding",
      value: formatCurrency(outstanding),
      icon: <TrendingUp className="w-4 h-4" />,
      color: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    {
      label: "Collected This Month",
      value: formatCurrency(collected),
      icon: <CheckCircle2 className="w-4 h-4" />,
      color: "bg-green-500/10 text-green-400 border-green-500/20",
    },
    {
      label: "Overdue Invoices",
      value: `${overdueCount} invoices · ${formatCurrency(overdue)}`,
      icon: <AlertCircle className="w-4 h-4" />,
      color: "bg-destructive/10 text-destructive border-destructive/20",
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {summaryCards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-4 flex items-center gap-4"
          >
            <div className={`p-2.5 rounded-xl border ${c.color}`}>{c.icon}</div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{c.label}</p>
              <p className="font-semibold text-foreground truncate">
                {c.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search patient name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 glass border-white/10"
            data-ocid="invoice-search"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger
            className="w-full sm:w-40 glass border-white/10"
            data-ocid="invoice-status-filter"
          >
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-muted-foreground uppercase tracking-wide">
                <th className="text-left px-5 py-4 font-medium">Invoice #</th>
                <th className="text-left px-5 py-4 font-medium">Patient</th>
                <th className="text-left px-5 py-4 font-medium hidden md:table-cell">
                  Date
                </th>
                <th className="text-right px-5 py-4 font-medium">Amount</th>
                <th className="text-center px-5 py-4 font-medium">Status</th>
                <th className="text-right px-5 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv, i) => (
                <motion.tr
                  key={inv.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-smooth group"
                  data-ocid={`invoice-row-${inv.id}`}
                >
                  <td className="px-5 py-4">
                    <span className="font-mono text-xs text-primary">
                      {invoiceNumber(inv.id)}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-medium text-foreground">
                    {inv.patientName}
                  </td>
                  <td className="px-5 py-4 text-muted-foreground hidden md:table-cell">
                    {formatDate(inv.date)}
                  </td>
                  <td className="px-5 py-4 text-right font-semibold tabular-nums">
                    {formatCurrency(inv.amount)}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <StatusBadge status={inv.status as InvoiceStatus} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelected(inv)}
                        className="p-1.5 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth opacity-50 group-hover:opacity-100"
                        aria-label="View invoice"
                        data-ocid={`view-invoice-${inv.id}`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          toast.success(`Downloading ${invoiceNumber(inv.id)}...`)
                        }
                        className="p-1.5 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth opacity-50 group-hover:opacity-100"
                        aria-label="Download invoice"
                        data-ocid={`download-invoice-${inv.id}`}
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <p className="text-muted-foreground text-sm">
                      No invoices match your filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      <AnimatePresence>
        {selected && (
          <InvoiceModal invoice={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}