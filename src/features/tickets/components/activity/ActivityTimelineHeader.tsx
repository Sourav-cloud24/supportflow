"use client";

import {
  Activity, RefreshCw, Users, MessageSquare, LockKeyhole, Flag,
} from "lucide-react";

import type {
  ActivityCategory, ActivityTimelineStatistics,
} from "../../types/activity-timeline.type";

import { cn } from "@/lib/utils";

interface ActivityTimelineHeaderProps {
  statistics: ActivityTimelineStatistics;
  selectedCategory: ActivityCategory;
  onCategoryChange: (category: ActivityCategory) => void;
}

export default function ActivityTimelineHeader({
  statistics, selectedCategory, onCategoryChange,
}: ActivityTimelineHeaderProps) {
  const metrics = [
    { label: "Total Events", value: statistics.totalEvents, category: "all" as const, icon: Activity, color: "text-primary" },
    { label: "Lifecycle", value: statistics.lifecycleEvents, category: "lifecycle" as const, icon: RefreshCw, color: "text-amber-600 dark:text-amber-400" },
    { label: "Assignments", value: statistics.assignmentEvents, category: "assignment" as const, icon: Users, color: "text-violet-600 dark:text-violet-400" },
    { label: "Replies", value: statistics.messageEvents, category: "messages" as const, icon: MessageSquare, color: "text-blue-600 dark:text-blue-400" },
    { label: "Internal Notes", value: statistics.internalNotes, category: "notes" as const, icon: LockKeyhole, color: "text-amber-600 dark:text-amber-400" },
    { label: "Priority Changes", value: statistics.priorityChanges, category: "priority" as const, icon: Flag, color: "text-red-600 dark:text-red-400" },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-semibold tracking-tight">Ticket Activity</h2>

        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          Review the complete history of actions performed on this ticket.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {metrics.map(({ label, value, category, icon: Icon, color }) => (
          <button
            key={category}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => onCategoryChange(category)}
            className={cn(
              "min-w-0 space-y-2 rounded-xl border p-3 text-left transition-colors",
              selectedCategory === category
                ? "border-primary/30 bg-primary/5"
                : "border-border bg-card hover:border-primary/20 hover:bg-muted/40"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium text-muted-foreground">{label}</span>
              <Icon className={cn("h-4 w-4 shrink-0", color)} strokeWidth={1.8} />
            </div>

            <p className="text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
          </button>
        ))}
      </div>
    </div>
  );
}