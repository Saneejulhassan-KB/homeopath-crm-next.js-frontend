"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Appointment, AppointmentStatus } from "@/types";
import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import { CALENDAR_DOT } from "./constants";

interface CalendarProps {
  currentMonth: Date;
  appointments: Appointment[];
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function AppointmentCalendar({
  currentMonth,
  appointments,
  selectedDate,
  onSelectDate,
  onPrev,
  onNext,
}: CalendarProps) {
  const calDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth));
    const end = endOfWeek(endOfMonth(currentMonth));
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const appointmentsByDate = useMemo(() => {
    const map = new Map<string, Appointment[]>();
    for (const appt of appointments) {
      const key = appt.date;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(appt);
    }
    return map;
  }, [appointments]);

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="glass-card p-5"
      data-ocid="appointments-calendar"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-display font-semibold text-foreground">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onPrev}
            data-ocid="calendar-prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onNext}
            data-ocid="calendar-next"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 mb-1">
        {weekdays.map((d) => (
          <div
            key={d}
            className="text-center text-[10px] font-medium text-muted-foreground uppercase tracking-wide pb-2"
          >
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {calDays.map((day) => {
          const key = format(day, "yyyy-MM-dd");
          const dayAppts = appointmentsByDate.get(key) ?? [];
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isSelected = selectedDate
            ? isSameDay(day, selectedDate)
            : false;
          const todayFlag = isToday(day);
          const dotStatuses = Array.from(
            new Set(dayAppts.map((a) => a.status as AppointmentStatus)),
          ).slice(0, 3);

          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectDate(day)}
              className={cn(
                "relative flex flex-col items-center justify-start pt-1 pb-1 rounded-lg min-h-[42px] cursor-pointer transition-smooth",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isCurrentMonth ? "text-foreground" : "text-muted-foreground/30",
                isSelected &&
                  "bg-primary/20 ring-2 ring-primary ring-offset-1 ring-offset-transparent",
                !isSelected &&
                  isCurrentMonth &&
                  "hover:bg-white/10 dark:hover:bg-white/5",
                todayFlag && !isSelected && "ring-2 ring-primary/50",
              )}
              data-ocid={`cal-day-${key}`}
            >
              <span
                className={cn(
                  "text-xs font-medium leading-none",
                  todayFlag && "text-primary font-bold",
                )}
              >
                {format(day, "d")}
              </span>
              {dotStatuses.length > 0 && (
                <div className="flex gap-0.5 mt-1">
                  {dotStatuses.map((s) => (
                    <span
                      key={s}
                      className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        CALENDAR_DOT[s],
                      )}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-border/50">
        {(
          [
            ["confirmed", "Confirmed"],
            ["pending", "Pending"],
            ["completed", "Completed"],
            ["cancelled", "Cancelled"],
          ] as [AppointmentStatus, string][]
        ).map(([s, label]) => (
          <div
            key={s}
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <span className={cn("w-2 h-2 rounded-full", CALENDAR_DOT[s])} />
            {label}
          </div>
        ))}
      </div>
    </motion.div>
  );
}