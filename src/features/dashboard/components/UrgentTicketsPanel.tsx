"use client";

import { Flag, ChevronRight, CircleCheck, UserRound } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import StatusBadge from "@/components/common/StatusBadge";
import UserAvatar from "@/components/common/UserAvatar";

import { useAppSelector } from "@/store/hooks";
import { selectUrgentTickets } from "@/store/selectors/dashboardSelectors";

import { useDashboardNavigation } from "../hooks/useDashboardNavigation";

export default function UrgentTicketsPanel() {
  const tickets = useAppSelector(selectUrgentTickets);
  const { openTicket } = useDashboardNavigation();

  return (
    <Card className="min-w-0 gap-0 rounded-xl py-0 shadow-none">
      <CardContent className="p-0">
        <div className="flex items-center justify-between gap-3 border-b border-border p-4 sm:p-5">
          <div className="flex min-w-0 items-start gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10">
              <Flag className="h-4 w-4 text-red-600 dark:text-red-400" />
            </div>

            <div>
              <h2 className="text-sm font-semibold">Urgent Tickets</h2>
              <p className="mt-1 text-[11px] text-muted-foreground">Active issues requiring attention</p>
            </div>
          </div>

          <span className="rounded-md bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
            {tickets.length}
          </span>
        </div>

        {tickets.length > 0 ? (
          <div className="max-h-[440px] divide-y divide-border overflow-y-auto">
            {tickets.map((ticket) => (
              <button
                key={ticket.ticketId}
                type="button"
                onClick={() => openTicket(ticket.ticketId)}
                className="group flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-muted/40"
              >
                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-500/10">
                  <Flag className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <p className="text-xs font-semibold leading-5">{ticket.subject}</p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      {ticket.ticketId} · {ticket.customer?.name ?? "Unknown Customer"}
                    </p>
                  </div>

                  <StatusBadge status={ticket.status} />

                  <div className="flex items-center gap-1.5">
                    {ticket.assignedAgent ? (
                      <UserAvatar
                        name={ticket.assignedAgent.name}
                        avatar={ticket.assignedAgent.avatar}
                        size="sm"
                        className="[&_[data-slot=avatar]]:size-5"
                      />
                    ) : (
                      <UserRound className="h-3.5 w-3.5 text-muted-foreground" />
                    )}

                    <span className="text-[11px] text-muted-foreground">
                      {ticket.assignedAgent?.name ?? "Unassigned"}
                    </span>
                  </div>
                </div>

                <ChevronRight className="mt-1.5 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
              </button>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[220px] flex-col items-center justify-center p-5 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
              <CircleCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>

            <p className="mt-3 text-sm font-semibold">No active urgent tickets</p>

            <p className="mt-1 text-xs text-muted-foreground">
              There are currently no urgent issues requiring attention.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}