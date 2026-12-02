"use client";

import { PermissionLock } from "@/components/dashboard/permission-lock";
import {
  GlassTooltip,
  containerVariants,
  itemVariants,
} from "@/components/dashboard/shared";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import {
  APPT_DATA,
  CLINIC_STATS,
  DOCTOR_PERFORMANCE_DATA,
  REVENUE_DATA,
  type ApptPeriod,
  type DoctorPeriod,
  type RevenuePeriod,
} from "@/data/dashboard-charts";
import {
  DEMO_CLINICS,
  type DemoClinic,
} from "@/data/dashboard-clinics";
import {
  DATE_FILTER_OPTIONS,
  type DateFilterOption,
  computeFilteredStats,
  formatDateRangeLabel,
  getDateRangeForFilter,
} from "@/lib/dashboard/date-filter";
import type { RoleId } from "@/types";
import { endOfDay, startOfDay } from "date-fns";
import {
  Activity,
  AlertCircle,
  Building2,
  Calendar,
  CalendarDays,
  ChevronRight,
  DollarSign,
  Plus,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { type DateRange, DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

interface AdminDashboardProps {
  roleId?: RoleId;
}

const emptyClinicForm = {
  name: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  phone: "",
  email: "",
  registrationNumber: "",
};

export function AdminDashboard({ roleId = "main-admin" }: AdminDashboardProps) {
  const [clinics, setClinics] = useState<DemoClinic[]>(DEMO_CLINICS);
  const [activeIdx, setActiveIdx] = useState(0);
  const [addOpen, setAddOpen] = useState(false);
  const [newClinic, setNewClinic] = useState(emptyClinicForm);
  const [adding, setAdding] = useState(false);
  const [revenuePeriod, setRevenuePeriod] = useState<RevenuePeriod>("6 Months");
  const [apptPeriod, setApptPeriod] = useState<ApptPeriod>("Weekly");
  const [doctorPeriod, setDoctorPeriod] = useState<DoctorPeriod>("Today");

  const [dateFilterOpen, setDateFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] =
    useState<DateFilterOption>("Today");
  const [customRange, setCustomRange] = useState<DateRange | undefined>(
    undefined,
  );
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
  const dateFilterRef = useRef<HTMLDivElement>(null);

  const isDragging = useRef(false);
  const dragStart = useRef<Date | null>(null);

  async function handleAddClinic() {
    if (!newClinic.name.trim()) {
      toast.error("Clinic name is required.");
      return;
    }
    setAdding(true);
    await new Promise((r) => setTimeout(r, 400));
    const clinic: DemoClinic = {
      id: `clinic-${Date.now()}`,
      name: newClinic.name.trim(),
      address: newClinic.address,
      city: newClinic.city,
      state: newClinic.state,
      country: newClinic.country,
      phone: newClinic.phone,
      email: newClinic.email,
      registrationNumber: newClinic.registrationNumber,
    };
    setClinics((prev) => [...prev, clinic]);
    setAdding(false);
    setAddOpen(false);
    setNewClinic(emptyClinicForm);
    toast.success("New clinic added!");
  }

  const stats = CLINIC_STATS[activeIdx] ?? CLINIC_STATS[0];

  const activeDateRange = ((): { from: Date; to: Date } | null => {
    if (
      selectedFilter === "Custom Range" &&
      customRange?.from &&
      customRange?.to
    ) {
      return {
        from: startOfDay(customRange.from),
        to: endOfDay(customRange.to),
      };
    }
    return getDateRangeForFilter(selectedFilter);
  })();

  const filteredStats = activeDateRange
    ? computeFilteredStats(activeDateRange)
    : null;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dateFilterRef.current &&
        !dateFilterRef.current.contains(e.target as Node)
      ) {
        setDateFilterOpen(false);
        setShowCustomCalendar(false);
      }
    }
    if (dateFilterOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [dateFilterOpen]);

  useEffect(() => {
    function handleMouseUp() {
      if (isDragging.current) {
        isDragging.current = false;
        dragStart.current = null;
        if (customRange?.from && customRange?.to) {
          setSelectedFilter("Custom Range");
          setDateFilterOpen(false);
          setShowCustomCalendar(false);
        }
      }
    }
    document.addEventListener("mouseup", handleMouseUp);
    return () => document.removeEventListener("mouseup", handleMouseUp);
  }, [customRange]);

  const filterButtonLabel = ((): string => {
    if (
      selectedFilter === "Custom Range" &&
      customRange?.from &&
      customRange?.to
    ) {
      return formatDateRangeLabel({
        from: customRange.from,
        to: customRange.to,
      });
    }
    return selectedFilter;
  })();

  return (
    <motion.div
      className="space-y-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      data-ocid="admin-dashboard"
    >
      <motion.div variants={itemVariants}>
        <PageHeader
          title={roleId === "main-admin" ? "Admin Dashboard" : "Dashboard"}
          description="Clinic-wide overview — all operations at a glance."
          breadcrumb={[{ label: "Dashboard" }]}
        />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="flex flex-wrap items-center gap-3"
      >
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
          <Building2 className="w-4 h-4" />
          Managing {clinics.length} Clinic{clinics.length !== 1 ? "s" : ""}
        </div>
        {clinics.length > 1 && (
          <div
            className="flex gap-2 overflow-x-auto pb-1"
            data-ocid="admin.clinic_switcher"
          >
            {clinics.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all whitespace-nowrap ${
                  activeIdx === i
                    ? "bg-primary/20 text-primary border-primary/40 ring-1 ring-primary/30 shadow-sm"
                    : "bg-white/5 border-white/10 text-muted-foreground hover:border-white/25 hover:text-foreground"
                }`}
                data-ocid={`admin.clinic_tab.${i + 1}`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
        <div className="ml-auto flex items-center gap-2 flex-wrap">
          <div className="relative" ref={dateFilterRef}>
            <button
              type="button"
              onClick={() => {
                setDateFilterOpen((v) => !v);
                setShowCustomCalendar(false);
              }}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-white/15 text-muted-foreground hover:text-foreground hover:border-white/30 transition-all"
              data-ocid="admin.date_filter_button"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              {filterButtonLabel}
            </button>
            <AnimatePresence>
              {dateFilterOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 rounded-xl border border-white/15 bg-card/95 backdrop-blur-xl shadow-2xl z-50 overflow-hidden"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: showCustomCalendar ? "auto" : "14rem",
                  }}
                >
                  <div className="flex flex-col" style={{ minWidth: "14rem" }}>
                    {DATE_FILTER_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          if (opt === "Custom Range") {
                            setShowCustomCalendar(true);
                          } else {
                            setSelectedFilter(opt);
                            setDateFilterOpen(false);
                            setShowCustomCalendar(false);
                          }
                        }}
                        className={`w-full text-left px-4 py-2 text-xs transition-colors ${
                          selectedFilter === opt && !showCustomCalendar
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                        }`}
                        data-ocid={`admin.date_filter.option.${opt.toLowerCase().replace(/\s+/g, "_")}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {showCustomCalendar && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-3 border-l border-white/10"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-foreground">
                          Select Range
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowCustomCalendar(false)}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <span className="text-xs">Close</span>
                        </button>
                      </div>
                      <div
                        onMouseDown={(e) => {
                          const target = e.target as HTMLElement;
                          const dayBtn = target.closest(
                            "[data-day]",
                          ) as HTMLElement | null;
                          if (dayBtn) {
                            const dayAttr = dayBtn.getAttribute("data-day");
                            if (dayAttr) {
                              const day = new Date(dayAttr);
                              isDragging.current = true;
                              dragStart.current = day;
                              setCustomRange({ from: day, to: day });
                            }
                          }
                        }}
                        onMouseMove={(e) => {
                          if (!isDragging.current || !dragStart.current) return;
                          const target = e.target as HTMLElement;
                          const dayBtn = target.closest(
                            "[data-day]",
                          ) as HTMLElement | null;
                          if (dayBtn) {
                            const dayAttr = dayBtn.getAttribute("data-day");
                            if (dayAttr) {
                              const end = new Date(dayAttr);
                              const start = dragStart.current;
                              if (start <= end) {
                                setCustomRange({ from: start, to: end });
                              } else {
                                setCustomRange({ from: end, to: start });
                              }
                            }
                          }
                        }}
                      >
                        <DayPicker
                          mode="range"
                          selected={customRange}
                          onSelect={(range) => {
                            setCustomRange(range);
                            if (range?.from && range?.to) {
                              setSelectedFilter("Custom Range");
                              setDateFilterOpen(false);
                              setShowCustomCalendar(false);
                            }
                          }}
                          numberOfMonths={2}
                          className="rdp-custom"
                        />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {(selectedFilter !== "Today" || customRange) && (
            <button
              type="button"
              onClick={() => {
                setSelectedFilter("Today");
                setCustomRange(undefined);
                setDateFilterOpen(false);
                setShowCustomCalendar(false);
              }}
              className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full border border-red-400/20 text-red-400/80 hover:text-red-400 hover:border-red-400/40 hover:bg-red-400/10 transition-all"
              data-ocid="admin.clear_filter_button"
            >
              <X className="w-3 h-3" />
              Clear Filter
            </button>
          )}
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-white/15 text-muted-foreground hover:text-foreground hover:border-white/30 transition-all"
            data-ocid="admin.add_clinic_button"
          >
            <Plus className="w-3.5 h-3.5" /> Add Clinic
          </button>
        </div>
      </motion.div>

      {clinics[activeIdx] && (
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          <ChevronRight className="w-3.5 h-3.5" />
          <span>
            Showing stats for{" "}
            <strong className="text-foreground">
              {clinics[activeIdx]?.name}
            </strong>
          </span>
        </motion.div>
      )}

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
      >
        <PermissionLock
          roleId={roleId}
          permission="dashboard.total_appointments"
        >
          <StatCard
            title="Total Appointments"
            value={filteredStats?.appointments ?? stats.appts}
            change={5}
            icon={<Calendar className="w-5 h-5" />}
            color="purple"
          />
        </PermissionLock>
        <PermissionLock roleId={roleId} permission="dashboard.total_visitors">
          <StatCard
            title="Total Visitors"
            value={filteredStats?.visitors ?? 1580}
            change={12}
            icon={<Users className="w-5 h-5" />}
            color="teal"
          />
        </PermissionLock>
        <PermissionLock roleId={roleId} permission="dashboard.case_taken">
          <StatCard
            title="Cases Taken"
            value={filteredStats?.casesTaken ?? 312}
            change={8}
            icon={<Activity className="w-5 h-5" />}
            color="amber"
          />
        </PermissionLock>
        <PermissionLock roleId={roleId} permission="dashboard.total_revenue">
          <StatCard
            title="Total Revenue"
            value={
              filteredStats
                ? `₹${filteredStats.revenue.toLocaleString("en-IN")}`
                : stats.revenue
            }
            change={8}
            icon={<DollarSign className="w-5 h-5" />}
            color="green"
          />
        </PermissionLock>
        <PermissionLock
          roleId={roleId}
          permission="dashboard.new_registrations"
        >
          <StatCard
            title="New Registrations"
            value={filteredStats?.newRegistrations ?? 0}
            change={3}
            icon={<UserPlus className="w-5 h-5" />}
            color="rose"
          />
        </PermissionLock>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <PermissionLock roleId={roleId} permission="dashboard.total_patients">
          <StatCard
            title="Total Patients"
            value={stats.patients}
            change={12}
            icon={<Users className="w-5 h-5" />}
            color="teal"
          />
        </PermissionLock>
        <PermissionLock roleId={roleId} permission="dashboard.pending_cases">
          <div
            className="glass-card p-5 flex items-center gap-4"
            data-ocid="admin-pending-cases"
          >
            <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/20">
              <AlertCircle className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="text-3xl font-bold font-display text-foreground">
                23
              </p>
              <p className="text-sm text-muted-foreground">Pending Cases</p>
              <p className="text-xs text-amber-400 mt-1">
                Needs follow-up this week
              </p>
            </div>
          </div>
        </PermissionLock>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        <PermissionLock roleId={roleId} permission="dashboard.total_revenue">
          <div className="glass-card p-5" data-ocid="admin-revenue-chart">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-semibold text-foreground">
                  Revenue Trend
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {revenuePeriod === "3 Months"
                    ? "Last 3 months"
                    : revenuePeriod === "1 Year"
                      ? "Last 12 months"
                      : "Last 6 months"}
                </p>
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                +43%
              </span>
            </div>
            <div className="flex gap-2 mb-4">
              {(["3 Months", "6 Months", "1 Year"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setRevenuePeriod(p)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                    revenuePeriod === p
                      ? "bg-primary/20 text-primary border-primary/40 ring-1 ring-primary/30"
                      : "bg-white/5 border-white/10 text-muted-foreground hover:border-white/25 hover:text-foreground"
                  }`}
                  data-ocid={`admin.revenue_toggle.${p.toLowerCase().replace(" ", "_")}`}
                >
                  {p}
                </button>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart
                data={[...REVENUE_DATA[revenuePeriod]]}
                margin={{ top: 5, right: 10, left: -10, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.06)"
                />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<GlassTooltip />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="oklch(0.65 0.18 150)"
                  strokeWidth={2.5}
                  dot={{ fill: "oklch(0.65 0.18 150)", r: 3, strokeWidth: 0 }}
                  activeDot={{
                    r: 5,
                    fill: "oklch(0.65 0.18 150)",
                    strokeWidth: 0,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </PermissionLock>
        <PermissionLock
          roleId={roleId}
          permission="dashboard.total_appointments"
        >
          <div className="glass-card p-5" data-ocid="admin-appt-chart">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-semibold text-foreground">
                  Appointment Volume
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {apptPeriod === "Daily"
                    ? "Today"
                    : apptPeriod === "Weekly"
                      ? "This week"
                      : apptPeriod === "Monthly"
                        ? "This month"
                        : "This year"}
                </p>
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                {apptPeriod}
              </span>
            </div>
            <div className="flex gap-2 mb-4">
              {(["Daily", "Weekly", "Monthly", "Yearly"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setApptPeriod(p)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                    apptPeriod === p
                      ? "bg-primary/20 text-primary border-primary/40 ring-1 ring-primary/30"
                      : "bg-white/5 border-white/10 text-muted-foreground hover:border-white/25 hover:text-foreground"
                  }`}
                  data-ocid={`admin.appt_toggle.${p.toLowerCase()}`}
                >
                  {p}
                </button>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart
                data={[...APPT_DATA[apptPeriod]]}
                margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.06)"
                />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<GlassTooltip />} />
                <Bar
                  dataKey="appointments"
                  name="Appointments"
                  fill="oklch(0.65 0.18 190)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </PermissionLock>
      </motion.div>

      <motion.div variants={itemVariants}>
        <PermissionLock
          roleId={roleId}
          permission="dashboard.doctor_performance"
        >
          <div className="glass-card p-5" data-ocid="admin-doctor-table">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-foreground">
                Doctor Performance
              </h3>
              <div className="flex gap-2">
                {(["Today", "Week", "Month", "Year"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setDoctorPeriod(p)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                      doctorPeriod === p
                        ? "bg-primary/20 text-primary border-primary/40 ring-1 ring-primary/30"
                        : "bg-white/5 border-white/10 text-muted-foreground hover:border-white/25 hover:text-foreground"
                    }`}
                    data-ocid={`admin.doctor_toggle.${p.toLowerCase()}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    {[
                      "Doctor Name",
                      doctorPeriod === "Today"
                        ? "Patients Today"
                        : doctorPeriod === "Week"
                          ? "Patients This Week"
                          : doctorPeriod === "Month"
                            ? "Patients This Month"
                            : "Patients This Year",
                      "Cases Open",
                      "Avg Rating",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left text-xs font-semibold text-muted-foreground py-2 pr-4 last:pr-0"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {DOCTOR_PERFORMANCE_DATA[doctorPeriod].map((row, i) => (
                    <tr
                      key={row.name}
                      className="border-b border-white/5 hover:bg-white/[0.03] transition-colors"
                      data-ocid={`admin-doctor.item.${i + 1}`}
                    >
                      <td className="py-3 pr-4 font-medium text-foreground">
                        {row.name}
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground tabular-nums">
                        {row.patients}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full ${row.openCases > 3 ? "bg-amber-500/15 text-amber-400" : "bg-green-500/15 text-green-400"}`}
                        >
                          {row.openCases}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <span className="text-xs font-bold text-primary">
                          ⭐ {row.rating}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </PermissionLock>
      </motion.div>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent
          className="glass border-white/10 bg-card/95 backdrop-blur-xl"
          data-ocid="admin.add_clinic.dialog"
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" /> Add New Clinic
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">
                Clinic Name *
              </Label>
              <Input
                value={newClinic.name}
                onChange={(e) =>
                  setNewClinic((c) => ({ ...c, name: e.target.value }))
                }
                placeholder="Healing Roots Clinic"
                className="glass border-white/10 bg-white/5"
                data-ocid="admin.add_clinic.name_input"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">
                  City
                </Label>
                <Input
                  value={newClinic.city}
                  onChange={(e) =>
                    setNewClinic((c) => ({ ...c, city: e.target.value }))
                  }
                  placeholder="Mumbai"
                  className="glass border-white/10 bg-white/5"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">
                  Country
                </Label>
                <Input
                  value={newClinic.country}
                  onChange={(e) =>
                    setNewClinic((c) => ({ ...c, country: e.target.value }))
                  }
                  placeholder="India"
                  className="glass border-white/10 bg-white/5"
                />
              </div>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">
                Address
              </Label>
              <Input
                value={newClinic.address}
                onChange={(e) =>
                  setNewClinic((c) => ({ ...c, address: e.target.value }))
                }
                placeholder="Street address"
                className="glass border-white/10 bg-white/5"
              />
            </div>
          </div>
          <div className="flex gap-2 mt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setAddOpen(false)}
              className="flex-1"
              data-ocid="admin.add_clinic.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleAddClinic}
              disabled={adding}
              className="flex-1 bg-primary hover:bg-primary/90"
              data-ocid="admin.add_clinic.confirm_button"
            >
              {adding ? "Adding..." : "Add Clinic"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}