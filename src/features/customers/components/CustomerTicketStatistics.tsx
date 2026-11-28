import { Ticket, Inbox, CircleCheck, Archive, Activity } from "lucide-react";

import type { selectCustomerStatistics } from "@/store/selectors/customerSelectors";
import { cn } from "@/lib/utils";

type CustomerStatistics = ReturnType<typeof selectCustomerStatistics>;

interface CustomerTicketStatisticsProps {
  statistics: CustomerStatistics;
}

export default function CustomerTicketStatistics({ statistics }: CustomerTicketStatisticsProps) {
  const metrics = [
    {
      label: "Total Tickets",
      value: statistics.totalTickets,
      icon: Ticket,
      iconClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    },
    {
      label: "Open Tickets",
      value: statistics.openTickets,
      icon: Inbox,
      iconClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      label: "Resolved",
      value: statistics.resolvedTickets,
      icon: CircleCheck,
      iconClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Closed",
      value: statistics.closedTickets,
      icon: Archive,
      iconClass: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
    },
  ];

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 gap-2">
        {metrics.map(({ label, value, icon: Icon, iconClass }) => (
          <div key={label} className="min-w-0 rounded-xl border border-border bg-background/60 p-3">
            <div className="flex items-center justify-between gap-1">
              <p className="text-[10px] font-medium text-muted-foreground">{label}</p>

              <div className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-md", iconClass)}>
                <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
              </div>
            </div>

            <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Active Ticket Summary */}
      <div className="flex items-center justify-between gap-2 rounded-lg border border-primary/10 bg-primary/5 px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5 text-primary" />
          <span className="text-[11px] font-medium text-primary">Active Tickets</span>
        </div>

        <span className="text-xs font-semibold text-primary tabular-nums">
          {statistics.activeTickets}
        </span>
      </div>
    </div>
  );
}