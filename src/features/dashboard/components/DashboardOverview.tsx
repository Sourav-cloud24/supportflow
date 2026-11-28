"use client";

import DashboardHeader from "./DashboardHeader";
import DashboardStatistics from "./DashboardStatistics";
import TicketActivityChart from "./TicketActivityChart";
import TicketDistributionChart from "./TicketDistributionChart";
import RecentTicketsTable from "./RecentTicketsTable";
import UrgentTicketsPanel from "./UrgentTicketsPanel";
import AgentWorkload from "./AgentWorkload";

import { useDashboardDate } from "../hooks/useDashboardDate";

export default function DashboardOverview() {
  const { dateKey, isReady } = useDashboardDate();

  return (
    <div className="page-container space-y-6">
      {/* Dashboard Header */}
      <DashboardHeader dateKey={dateKey} />

      {/* Mandatory KPI Statistics */}
      <DashboardStatistics dateKey={dateKey} />

      {/* Dashboard Charts */}
      <section aria-label="Ticket analytics" className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <TicketActivityChart dateKey={dateKey} />
        <TicketDistributionChart isReady={isReady} />
      </section>

      {/* Recent Ticket Activity */}
      <RecentTicketsTable isReady={isReady} />

      {/* Priority and Workload */}
      <section aria-label="Support team workload" className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <UrgentTicketsPanel />
        <AgentWorkload />
      </section>

      {/* Dashboard Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border py-3 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Dashboard connected to workspace data
        </div>

        <span>SupportFlow · Customer Support Platform</span>
      </footer>
    </div>
  );
}