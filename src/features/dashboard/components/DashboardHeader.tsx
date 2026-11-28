"use client";

import { ArrowUpRight, CalendarDays, Headset, Inbox, Activity, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useAppSelector } from "@/store/hooks";
import { selectCurrentAgent } from "@/store/selectors/ticketSelectors";
import { selectDashboardWorkspaceSummary } from "@/store/selectors/dashboardSelectors";

import { useDashboardNavigation } from "../hooks/useDashboardNavigation";
import { formatDashboardDate } from "../utils/dashboard.utils";

interface DashboardHeaderProps {
  dateKey: string;
}

export default function DashboardHeader({ dateKey }: DashboardHeaderProps) {
  const currentAgent = useAppSelector(selectCurrentAgent);
  const summary = useAppSelector(selectDashboardWorkspaceSummary);

  const { openInbox } = useDashboardNavigation();

  const firstName = currentAgent?.name.trim().split(/\s+/)[0] || "Agent";

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
            <Headset className="h-3.5 w-3.5" />
            Support Workspace
          </div>

          <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">
            Welcome, {firstName}
          </h1>

          <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
            Monitor customer support activity and manage your team's workload.
          </p>

          <div className="mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatDashboardDate(dateKey)}
          </div>
        </div>

        <Button type="button" onClick={() => openInbox()} className="w-fit gap-2 shadow-none">
          <Inbox className="h-4 w-4" />
          Open Ticket Inbox
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-border bg-card px-4 py-3">
        <div className="flex items-center gap-2 text-xs">
          <Activity className="h-4 w-4 text-primary" />
          <span className="font-semibold tabular-nums">{summary.activeTickets}</span>
          <span className="text-muted-foreground">Active tickets</span>
        </div>

        <div className="hidden h-4 w-px bg-border sm:block" />

        <div className="flex items-center gap-2 text-xs">
          <UserRound className="h-4 w-4 text-muted-foreground" />
          <span className="font-semibold tabular-nums">{summary.unassignedTickets}</span>
          <span className="text-muted-foreground">Active unassigned</span>
        </div>

        <div className="hidden h-4 w-px bg-border sm:block" />

        <div className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="font-semibold tabular-nums">
            {summary.onlineAgents}/{summary.totalAgents}
          </span>
          <span className="text-muted-foreground">Agents online</span>
        </div>
      </div>
    </div>
  );
}