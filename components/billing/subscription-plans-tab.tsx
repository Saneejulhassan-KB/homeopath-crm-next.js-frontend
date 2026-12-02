"use client";

import { subscriptionPlans } from "@/components/billing/subscription-plans-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/formatters";
import { CheckCircle2, Star } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export function SubscriptionPlansTab() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        You are currently on the{" "}
        <span className="text-primary font-semibold">Professional</span> plan.
        Upgrade or downgrade anytime.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {subscriptionPlans.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: i * 0.1,
              type: "spring",
              stiffness: 260,
              damping: 22,
            }}
            whileHover={{ scale: 1.02, y: -4 }}
            className={`glass-card p-6 flex flex-col relative border ${plan.color} ${plan.popular ? "shadow-elevated" : ""}`}
            data-ocid={`plan-card-${plan.id}`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full shadow">
                  <Star className="w-3 h-3 fill-current" />
                  Most Popular
                </span>
              </div>
            )}

            <div className="mb-5 mt-2">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-lg font-display font-bold ${plan.accent}`}>
                  {plan.name}
                </h3>
                {plan.current && (
                  <Badge
                    variant="secondary"
                    className="text-xs bg-primary/10 text-primary border-primary/20"
                    data-ocid="current-plan-badge"
                  >
                    Current
                  </Badge>
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-display font-bold text-foreground">
                  {formatCurrency(plan.price)}
                </span>
                <span className="text-xs text-muted-foreground">/month</span>
              </div>
            </div>

            <ul className="space-y-2.5 mb-6 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <CheckCircle2
                    className={`w-4 h-4 mt-0.5 shrink-0 ${plan.accent}`}
                  />
                  <span className="text-muted-foreground">{f}</span>
                </li>
              ))}
            </ul>

            <Button
              variant={plan.btnVariant}
              className="w-full"
              onClick={() =>
                plan.current
                  ? toast.info("You are already on this plan.")
                  : toast.info("Contact sales to upgrade: sales@homeopath.com")
              }
              data-ocid={`plan-btn-${plan.id}`}
            >
              {plan.current ? "Current Plan" : "Upgrade Plan"}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}