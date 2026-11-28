"use client";

import { Users, ChevronRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import UserAvatar from "@/components/common/UserAvatar";

import { useAppSelector } from "@/store/hooks";
import { selectAgentWorkload } from "@/store/selectors/dashboardSelectors";

import { AGENT_AVAILABILITY_CONFIG, AGENT_ROLE_LABELS } from "@/constants/ticket.constants";

import { calculatePercentage } from "../utils/dashboard.utils";
import { useDashboardNavigation } from "../hooks/useDashboardNavigation";
import { cn } from "@/lib/utils";

export default function AgentWorkload() {
  const agents = useAppSelector(selectAgentWorkload);
  const { openInbox } = useDashboardNavigation();

  const maxActiveTickets = Math.max(0, ...agents.map((agent) => agent.activeTickets));

  return (
    <Card className="min-w-0 gap-0 rounded-xl py-0 shadow-none">
      <CardContent className="p-0">
        <div className="flex items-start gap-2.5 border-b border-border p-4 sm:p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Users className="h-4 w-4 text-primary" />
          </div>

          <div>
            <h2 className="text-sm font-semibold">Agent Workload</h2>
            <p className="mt-1 text-[11px] text-muted-foreground">Current active ticket assignments</p>
          </div>
        </div>

        <div className="max-h-[440px] divide-y divide-border overflow-y-auto">
          {agents.map((agent) => {
            const availability = AGENT_AVAILABILITY_CONFIG[agent.availability];
            const workloadPercentage = calculatePercentage(agent.activeTickets, maxActiveTickets);

            return (
              <button
                key={agent.agentId}
                type="button"
                aria-label={`View tickets assigned to ${agent.name}`}
                onClick={() => openInbox({ assignedAgentId: agent.agentId })}
                className="group w-full space-y-3 p-4 text-left transition-colors hover:bg-muted/40"
              >
                <div className="flex items-center gap-3">
                  <UserAvatar
                    name={agent.name}
                    avatar={agent.avatar}
                    availability={agent.availability}
                    size="md"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">{agent.name}</p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      {AGENT_ROLE_LABELS[agent.role]}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-base font-semibold leading-none tabular-nums">
                      {agent.activeTickets}
                    </p>
                    <p className="mt-1 text-[10px] text-muted-foreground">Active</p>
                  </div>

                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-300"
                    style={{ width: `${workloadPercentage}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                  <span className={cn("flex items-center gap-1 font-medium", availability.className)}>
                    <span className={cn("h-1.5 w-1.5 rounded-full", availability.dotClassName)} />
                    {availability.label}
                  </span>

                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <span>{agent.openTickets} open</span>
                    <span>{agent.inProgressTickets} in progress</span>

                    {agent.urgentTickets > 0 && (
                      <span className="font-medium text-red-600 dark:text-red-400">
                        {agent.urgentTickets} urgent
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}

          {agents.length === 0 && (
            <div className="p-6 text-center text-xs text-muted-foreground">
              No support agents available.
            </div>
          )}
        </div>

        <div className="border-t border-border px-4 py-3 text-[10px] leading-4 text-muted-foreground">
          Bars compare active assignments with the busiest agent. Select an agent to view their assigned tickets.
        </div>
      </CardContent>
    </Card>
  );
}