"use client";

import { InvoicesTab } from "@/components/billing/invoices-tab";
import { PaymentHistoryTab } from "@/components/billing/payment-history-tab";
import { SubscriptionPlansTab } from "@/components/billing/subscription-plans-tab";
import { PageHeader } from "@/components/ui/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CreditCard, FilePlus, Receipt, Sparkles } from "lucide-react";
import { toast } from "sonner";

export function BillingPageClient() {
  return (
    <div className="space-y-6" data-ocid="billing-page">
      <PageHeader
        title="Billing & Payments"
        description="Manage invoices, payment history, and subscription plans."
        breadcrumb={[{ label: "Dashboard", href: "/" }, { label: "Billing" }]}
        action={{
          label: "Create Invoice",
          icon: <FilePlus className="w-4 h-4" />,
          onClick: () =>
            toast.success("Invoice builder coming soon!", {
              description: "Draft a new invoice for any patient.",
            }),
        }}
      />

      <Tabs defaultValue="invoices" data-ocid="billing-tabs">
        <TabsList className="glass border border-white/10 p-1">
          <TabsTrigger
            value="invoices"
            className="data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
            data-ocid="tab-invoices"
          >
            <Receipt className="w-3.5 h-3.5 mr-1.5" />
            Invoices
          </TabsTrigger>
          <TabsTrigger
            value="payments"
            className="data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
            data-ocid="tab-payments"
          >
            <CreditCard className="w-3.5 h-3.5 mr-1.5" />
            Payment History
          </TabsTrigger>
          <TabsTrigger
            value="plans"
            className="data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
            data-ocid="tab-plans"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Subscription Plans
          </TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="mt-5">
          <InvoicesTab />
        </TabsContent>

        <TabsContent value="payments" className="mt-5">
          <PaymentHistoryTab />
        </TabsContent>

        <TabsContent value="plans" className="mt-5">
          <SubscriptionPlansTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}