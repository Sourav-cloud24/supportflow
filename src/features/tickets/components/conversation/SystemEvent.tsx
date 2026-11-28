"use client";

import { memo } from "react";

import { ACTIVITY_DISPLAY_CONFIG } from "@/constants/activity.constants";
import type { Activity } from "@/types/activity.type";

import { formatMessageTime, formatTicketDateTime } from "../../utils/ticket.utils";

interface SystemEventProps {
  activity: Activity;
}

function SystemEvent({ activity }: SystemEventProps) {
  const Icon = ACTIVITY_DISPLAY_CONFIG[activity.activityType].icon;

  return (
    <div className="flex justify-center px-1 py-1.5">
      <div className="flex max-w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-1 rounded-lg bg-muted/50 px-3 py-2 text-center">
        <Icon className="h-3 w-3 shrink-0 text-muted-foreground" strokeWidth={1.8} />

        <span className="text-[11px] leading-4 text-muted-foreground [overflow-wrap:anywhere]">
          {activity.description}
        </span>

        <span className="text-[10px] text-muted-foreground/70">·</span>

        <time dateTime={activity.createdAt} title={formatTicketDateTime(activity.createdAt)} className="shrink-0 text-[10px] text-muted-foreground">
          {formatMessageTime(activity.createdAt)}
        </time>
      </div>
    </div>
  );
}

export default memo(SystemEvent);