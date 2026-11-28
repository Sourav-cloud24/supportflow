"use client";

import { ArrowRight, UserRound } from "lucide-react";

import StatusBadge from "@/components/common/StatusBadge";
import PriorityBadge from "@/components/common/PriorityBadge";
import UserAvatar from "@/components/common/UserAvatar";

import { useAppSelector } from "@/store/hooks";
import { selectAgentMap } from "@/store/selectors/ticketSelectors";

import type { Activity } from "@/types/activity.type";

import { ACTIVITY_CATEGORY_MAP } from "../../constants/activity.constants";
import { isTicketStatus, isTicketPriority } from "../../utils/activity.utils";

interface ActivityValueChangeProps {
  activity: Activity;
}

export default function ActivityValueChange({ activity }: ActivityValueChangeProps) {
  const agents = useAppSelector(selectAgentMap);

  const { previousValue, newValue, activityType } = activity;
  const category = ACTIVITY_CATEGORY_MAP[activityType];

  if (previousValue === newValue) return null;

  const renderAgent = (agentId: string | null) => {
    const agent = agentId ? agents[agentId] : null;

    return (
      <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-md border border-border bg-card px-2 py-1">
        {agent ? (
          <UserAvatar name={agent.name} avatar={agent.avatar} size="sm" className="[&_[data-slot=avatar]]:size-5" />
        ) : (
          <UserRound className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        )}

        <span className="truncate text-[11px] font-medium">
          {agent?.name ?? agentId ?? "Unassigned"}
        </span>
      </span>
    );
  };

  const arrow = <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />;

  if (category === "assignment") {
    return (
      <div aria-label="Assignment change" className="flex flex-wrap items-center gap-2">
        {renderAgent(previousValue)}
        {arrow}
        {renderAgent(newValue)}
      </div>
    );
  }

  if (category === "priority" && isTicketPriority(previousValue) && isTicketPriority(newValue)) {
    return (
      <div aria-label="Priority change" className="flex flex-wrap items-center gap-2">
        <PriorityBadge priority={previousValue} />
        {arrow}
        <PriorityBadge priority={newValue} />
      </div>
    );
  }

  if (category === "lifecycle" && isTicketStatus(previousValue) && isTicketStatus(newValue)) {
    return (
      <div aria-label="Status change" className="flex flex-wrap items-center gap-2">
        <StatusBadge status={previousValue} />
        {arrow}
        <StatusBadge status={newValue} />
      </div>
    );
  }

  return null;
}