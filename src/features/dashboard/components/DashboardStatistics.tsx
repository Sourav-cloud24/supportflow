"use client";

import { Inbox, Flag, Clock3, CircleCheck, Timer } from "lucide-react";

import { useAppSelector } from "@/store/hooks";
import { selectDashboardStatistics, selectDashboardPrioritySummary } from "@/store/selectors/dashboardSelectors";

import DashboardMetricCard from "./DashboardMetricCard";

import { useDashboardNavigation } from "../hooks/useDashboardNavigation";
import { formatResponseTime } from "../utils/dashboard.utils";

interface DashboardStatisticsProps {
  dateKey: string;
}

export default function DashboardStatistics({ dateKey }: DashboardStatisticsProps) {
  const statistics = useAppSelector((state) => selectDashboardStatistics(state, dateKey));
  const priorities = useAppSelector(selectDashboardPrioritySummary);

  const { openInbox } = useDashboardNavigation();

  const metrics = [
    {
      label: "Open Tickets",
      value: statistics.openTickets,
      description: "New support requests",
      icon: Inbox,
      iconClassName: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      onClick: () => openInbox({ status: "open" }),
    },
    {
      label: "High Priority Tickets",
      value: statistics.highPriorityTickets,
      description: `${priorities.high} high · ${priorities.urgent} urgent`,
      icon: Flag,
      iconClassName: "bg-red-500/10 text-red-600 dark:text-red-400",
    },
    {
      label: "Waiting for Customer",
      value: statistics.waitingForCustomer,
      description: "Awaiting customer response",
      icon: Clock3,
      iconClassName: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      onClick: () => openInbox({ status: "waiting_for_customer" }),
    },
    {
      label: "Resolved Today",
      value: dateKey ? statistics.resolvedToday : "—",
      description: "Unique tickets resolved today",
      icon: CircleCheck,
      iconClassName: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Avg. Response Time",
      value: formatResponseTime(statistics.averageResponseTime),
      description: "Average first agent reply",
      icon: Timer,
      iconClassName: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    },
  ];

  return (
    <section aria-label="Support statistics" className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
      {metrics.map((metric) => (
        <DashboardMetricCard key={metric.label} {...metric} />
      ))}
    </section>
  );
}