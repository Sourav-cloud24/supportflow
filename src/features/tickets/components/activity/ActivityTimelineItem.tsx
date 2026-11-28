"use client";

import { memo } from "react";
import { Bot } from "lucide-react";

import UserAvatar from "@/components/common/UserAvatar";

import { useAppSelector } from "@/store/hooks";
import {
  selectAgentMap, selectCustomerMap, selectCurrentAgentId,
} from "@/store/selectors/ticketSelectors";

import { ACTIVITY_DISPLAY_CONFIG } from "@/constants/activity.constants";
import { ACTIVITY_TYPE_LABELS } from "@/constants/ticket.constants";

import type { Activity } from "@/types/activity.type";

import { getActivityActorName, getActivityActorAvatar } from "../../utils/activity.utils";
import { formatMessageTime, formatTicketDateTime } from "../../utils/ticket.utils";

import ActivityValueChange from "./ActivityValueChange";
import { cn } from "@/lib/utils";

interface ActivityTimelineItemProps {
  activity: Activity;
  isLast?: boolean;
}

function ActivityTimelineItem({ activity, isLast = false }: ActivityTimelineItemProps) {
  const agents = useAppSelector(selectAgentMap);
  const customers = useAppSelector(selectCustomerMap);
  const currentAgentId = useAppSelector(selectCurrentAgentId);

  const config = ACTIVITY_DISPLAY_CONFIG[activity.activityType];
  const Icon = config.icon;

  const actorName = getActivityActorName(activity, agents, customers);
  const actorAvatar = getActivityActorAvatar(activity, agents, customers);

  const isCurrentAgent =
    activity.actorType === "agent" && activity.actorId === currentAgentId;

  const actorRole =
    activity.actorType === "system" ? "System Event" :
    activity.actorType === "agent" ? "Support Agent" : "Customer";

  return (
    <li className="relative flex items-start gap-3 pb-5 last:pb-0 sm:gap-4">
      {/* Timeline Connector */}
      {!isLast && (
        <div aria-hidden="true" className="absolute bottom-0 left-[17px] top-9 w-px bg-border" />
      )}

      {/* Activity Icon */}
      <div className={cn(
        "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
        config.className
      )}>
        <Icon className={cn("h-[17px] w-[17px]", config.iconClassName)} strokeWidth={1.8} />
      </div>

      {/* Activity Content */}
      <article className="min-w-0 flex-1 space-y-3 rounded-xl border border-border bg-card p-3.5 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold leading-5">
              {ACTIVITY_TYPE_LABELS[activity.activityType]}
            </h3>

            <p className="mt-0.5 text-[10px] font-medium text-muted-foreground">
              {activity.ticketId}
            </p>
          </div>

          <time
            dateTime={activity.createdAt}
            title={formatTicketDateTime(activity.createdAt)}
            className="shrink-0 rounded-md bg-muted/60 px-2 py-1 text-[10px] font-medium text-muted-foreground"
          >
            {formatMessageTime(activity.createdAt)}
          </time>
        </div>

        {/* Activity Description */}
        <p className="text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">
          {activity.description}
        </p>

        {/* Previous and New Values */}
        <ActivityValueChange activity={activity} />

        {/* Activity Actor */}
        <div className="flex items-center gap-2 border-t border-border/70 pt-3">
          {activity.actorType === "system" ? (
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted">
              <Bot className="h-4 w-4 text-muted-foreground" />
            </div>
          ) : (
            <UserAvatar name={actorName} avatar={actorAvatar} size="sm" />
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-medium">
              {actorName}{isCurrentAgent ? " (You)" : ""}
            </p>

            <p className="mt-0.5 text-[10px] text-muted-foreground">
              {actorRole}
            </p>
          </div>
        </div>
      </article>
    </li>
  );
}

export default memo(ActivityTimelineItem);