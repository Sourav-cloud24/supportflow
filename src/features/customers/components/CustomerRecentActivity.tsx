"use client";

import { useState } from "react";
import { Activity as ActivityIcon, ChevronRight } from "lucide-react";

import { useAppSelector } from "@/store/hooks";
import { selectAgentMap, selectCustomerMap } from "@/store/selectors/ticketSelectors";

import { ACTIVITY_DISPLAY_CONFIG } from "@/constants/activity.constants";
import { ACTIVITY_TYPE_LABELS } from "@/constants/ticket.constants";

import { formatTicketDateTime } from "@/features/tickets/utils/ticket.utils";

import type { Activity } from "@/types/activity.type";

import { cn } from "@/lib/utils";

interface CustomerRecentActivityProps {
  activities: Activity[];
  onSelectTicket: (ticketId: string) => void;
}

export default function CustomerRecentActivity({ activities, onSelectTicket }: CustomerRecentActivityProps) {
  const agents = useAppSelector(selectAgentMap);
  const customers = useAppSelector(selectCustomerMap);

  const [showAll, setShowAll] = useState(false);

  const visibleActivities = showAll ? activities : activities.slice(0, 5);

  const getActorName = (activity: Activity): string => {
    if (activity.actorType === "system") return "System";

    if (activity.actorType === "agent") {
      return activity.actorId ? agents[activity.actorId]?.name ?? "Support Agent" : "Support Agent";
    }

    return activity.actorId ? customers[activity.actorId]?.name ?? "Customer" : "Customer";
  };

  if (!activities.length) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-muted/20 p-5 text-center">
        <ActivityIcon className="h-6 w-6 text-muted-foreground/60" />

        <p className="mt-2 text-xs font-medium">No recent activity</p>

        <p className="mt-1 text-[11px] text-muted-foreground">
          Customer support activity will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative">
        {visibleActivities.map((activity, index) => {
          const config = ACTIVITY_DISPLAY_CONFIG[activity.activityType];
          const Icon = config.icon;

          return (
            <div key={activity.activityId} className="relative flex items-start gap-2.5 pb-4 last:pb-0">
              {/* Timeline Connector */}
              {index < visibleActivities.length - 1 && (
                <div className="absolute bottom-0 left-[14px] top-8 w-px bg-border" />
              )}

              {/* Activity Icon */}
              <div className={cn("relative z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg", config.className)}>
                <Icon className={cn("h-3.5 w-3.5", config.iconClassName)} strokeWidth={1.8} />
              </div>

              {/* Activity Details */}
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-xs font-semibold leading-4">
                  {ACTIVITY_TYPE_LABELS[activity.activityType]}
                </p>

                <p className="text-[11px] leading-[18px] text-muted-foreground [overflow-wrap:anywhere]">
                  {activity.description}
                </p>

                <p className="text-[10px] font-medium text-muted-foreground">
                  {getActorName(activity)}
                </p>

                <time dateTime={activity.createdAt} className="block text-[10px] text-muted-foreground">
                  {formatTicketDateTime(activity.createdAt)}
                </time>

                {/* Related Ticket */}
                <button
                  type="button"
                  onClick={() => onSelectTicket(activity.ticketId)}
                  className="inline-flex max-w-full items-center gap-1 rounded-md bg-primary/5 px-1.5 py-1 text-[10px] font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  <span className="truncate">{activity.ticketId}</span>
                  <ChevronRight className="h-3 w-3 shrink-0" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {activities.length > 5 && (
        <button
          type="button"
          onClick={() => setShowAll((previous) => !previous)}
          className="w-full rounded-lg border border-border py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
        >
          {showAll ? "Show less" : `Show all ${activities.length} recent activities`}
        </button>
      )}
    </div>
  );
}