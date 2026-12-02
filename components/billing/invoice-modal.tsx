"use client";

import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { invoiceNumber } from "@/components/billing/billing-helpers";
import { formatCurrency, formatDate } from "@/lib/formatters";
import type { Invoice } from "@/types";
import { Printer, Receipt, X } from "lucide-react";
import { motion } from "motion/react";

export function InvoiceModal({
  invoice,
  onClose,
}: {
  invoice: Invoice;
  onClose: () => void;
}) {
  const subtotal = invoice.items.reduce((s, it) => s + it.total, 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;
  const invNum = invoiceNumber(invoice.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/60 backdrop-blur-sm"
      onClick={onClose}
      data-ocid="invoice-modal-overlay"
    >
      <motion.div
        initial={{ scale: 0.96, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 16 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        data-ocid="invoice-modal"
      >
        <div className="flex items-start justify-between p-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 rounded-lg bg-primary/15 border border-primary/20">
                <Receipt className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                {invNum}
              </span>
              <StatusBadge status={invoice.status} />
            </div>
            <h2 className="text-xl font-display font-bold text-foreground">
              HomeoPath Clinic
            </h2>
            <p className="text-xs text-muted-foreground">
              42, Wellness Lane, Bengaluru — 560001 · +91 80 4567 8900
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-smooth text-muted-foreground hover:text-foreground"
            aria-label="Close modal"
            data-ocid="invoice-modal-close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 p-6 border-b border-white/10">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Bill To
            </p>
            <p className="font-semibold text-foreground">
              {invoice.patientName}
            </p>
            <p className="text-xs text-muted-foreground">
              Patient ID: {invoice.patientId.toUpperCase()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Invoice Date
            </p>
            <p className="font-semibold text-foreground">
              {formatDate(invoice.date)}
            </p>
            <p className="text-xs text-muted-foreground">
              Payment: {invoice.paymentMethod}
            </p>
          </div>
        </div>

        <div className="p-6 border-b border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-muted-foreground uppercase tracking-wide border-b border-white/10">
                <th className="text-left pb-3 font-medium">Service / Item</th>
                <th className="text-center pb-3 font-medium">Qty</th>
                <th className="text-right pb-3 font-medium">Rate</th>
                <th className="text-right pb-3 font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.description} className="border-b border-white/5">
                  <td className="py-3 text-foreground">{item.description}</td>
                  <td className="py-3 text-center text-muted-foreground">
                    {item.quantity}
                  </td>
                  <td className="py-3 text-right text-muted-foreground">
                    {formatCurrency(item.unitPrice)}
                  </td>
                  <td className="py-3 text-right font-medium text-foreground">
                    {formatCurrency(item.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-b border-white/10">
          <div className="max-w-xs ml-auto space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>GST (18%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-foreground border-t border-white/10 pt-2 mt-2">
              <span>Total</span>
              <span className="text-primary">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-6">
          <p className="text-xs text-muted-foreground">
            Thank you for choosing HomeoPath Clinic.
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => window.print()}
            className="flex items-center gap-2"
            data-ocid="invoice-print-btn"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}