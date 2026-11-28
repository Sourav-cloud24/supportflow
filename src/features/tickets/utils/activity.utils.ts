import { format, parseISO } from "date-fns";

import type { Activity } from "@/types/activity.type";
import type { Agent } from "@/types/agent.type";
import type { Customer } from "@/types/customer.type";
import type { TicketStatus, TicketPriority } from "@/types/ticket.type";

import {
  ACTIVITY_TYPE_LABELS, TICKET_STATUS_CONFIG, TICKET_PRIORITY_CONFIG,
} from "@/constants/ticket.constants";

import { ACTIVITY_CATEGORY_MAP } from "../constants/activity.constants";

import type {
  ActivityTimelineFilters, ActivityTimelineStatistics, ActivityDateGroup,
} from "../types/activity-timeline.type";

export type AgentMap = Record<string, Agent>;
export type CustomerMap = Record<string, Customer>;

/* ========================== ACTOR INFORMATION ========================== */

export function getActivityActorName(activity: Activity, agents: AgentMap, customers: CustomerMap): string {
  if (activity.actorType === "system") return "System";

  if (activity.actorType === "agent") {
    return activity.actorId ? agents[activity.actorId]?.name ?? "Unknown Agent" : "Support Agent";
  }

  return activity.actorId ? customers[activity.actorId]?.name ?? "Unknown Customer" : "Customer";
}

export function getActivityActorAvatar(activity: Activity, agents: AgentMap, customers: CustomerMap): string | null {
  if (!activity.actorId || activity.actorType === "system") return null;

  return activity.actorType === "agent"
    ? agents[activity.actorId]?.avatar ?? null
    : customers[activity.actorId]?.avatar ?? null;
}

/* ========================== VALUE FORMATTING ========================== */

export function isTicketStatus(value: string | null): value is TicketStatus {
  return value !== null && Object.prototype.hasOwnProperty.call(TICKET_STATUS_CONFIG, value);
}

export function isTicketPriority(value: string | null): value is TicketPriority {
  return value !== null && Object.prototype.hasOwnProperty.call(TICKET_PRIORITY_CONFIG, value);
}

export function formatActivityValue(activity: Activity, value: string | null, agents: AgentMap): string {
  const category = ACTIVITY_CATEGORY_MAP[activity.activityType];

  if (category === "assignment") {
    return value ? agents[value]?.name ?? value : "Unassigned";
  }

  if (category === "lifecycle" && isTicketStatus(value)) {
    return TICKET_STATUS_CONFIG[value].label;
  }

  if (category === "priority" && isTicketPriority(value)) {
    return TICKET_PRIORITY_CONFIG[value].label;
  }

  return value ?? "—";
}

/* ========================== ACTIVITY FILTERING ========================== */

export function filterActivities(
  activities: Activity[],
  filters: ActivityTimelineFilters,
  agents: AgentMap,
  customers: CustomerMap
): Activity[] {
  const search = filters.searchQuery.trim().toLowerCase();

  const result = activities.filter((activity) => {
    const matchesCategory =
      filters.category === "all" ||
      ACTIVITY_CATEGORY_MAP[activity.activityType] === filters.category;

    const searchableText = [
      activity.ticketId,
      activity.description,
      ACTIVITY_TYPE_LABELS[activity.activityType],
      getActivityActorName(activity, agents, customers),
      formatActivityValue(activity, activity.previousValue, agents),
      formatActivityValue(activity, activity.newValue, agents),
    ].join(" ").toLowerCase();

    const matchesSearch = !search || searchableText.includes(search);

    return matchesCategory && matchesSearch;
  });

  return result.sort((a, b) => {
    const difference = Date.parse(b.createdAt) - Date.parse(a.createdAt);

    return filters.sortBy === "oldest" ? -difference : difference;
  });
}

/* ========================== ACTIVITY STATISTICS ========================== */

export function calculateActivityStatistics(activities: Activity[]): ActivityTimelineStatistics {
  const statistics: ActivityTimelineStatistics = {
    totalEvents: activities.length,
    lifecycleEvents: 0,
    assignmentEvents: 0,
    messageEvents: 0,
    internalNotes: 0,
    priorityChanges: 0,
  };

  for (const activity of activities) {
    const category = ACTIVITY_CATEGORY_MAP[activity.activityType];

    switch (category) {
      case "lifecycle":
        statistics.lifecycleEvents++;
        break;

      case "assignment":
        statistics.assignmentEvents++;
        break;

      case "messages":
        statistics.messageEvents++;
        break;

      case "notes":
        statistics.internalNotes++;
        break;

      case "priority":
        statistics.priorityChanges++;
        break;
    }
  }

  return statistics;
}

/* ========================== DATE GROUPING ========================== */

export function groupActivitiesByDate(activities: Activity[]): ActivityDateGroup[] {
  const groups = new Map<string, Activity[]>();

  for (const activity of activities) {
    const dateKey = format(parseISO(activity.createdAt), "yyyy-MM-dd");

    const existing = groups.get(dateKey);

    if (existing) {
      existing.push(activity);
    } else {
      groups.set(dateKey, [activity]);
    }
  }

  return Array.from(groups.entries()).map(([date, items]) => ({
    date,
    activities: items,
  }));
}