import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "../store";
import type { DashboardStatistics } from "@/types/support.type";
import type { TicketStatus } from "@/types/ticket.type";
import {
  selectTickets, selectActivities, selectTicketInboxItems, selectAgents,
} from "./ticketSelectors";

import {
  ACTIVE_TICKET_STATUSES,
  TICKET_STATUS_CONFIG,
} from "@/constants/ticket.constants";

/* ========================== DATE HELPERS ========================== */

export function getLocalDateKey(value: string | Date): string {
  const date = typeof value === "string" ? new Date(value) : value;

  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const selectDashboardDate = (_state: RootState, dateKey: string) => dateKey;

/* ========================== DASHBOARD STATISTICS ========================== */

export const selectDashboardStatistics = createSelector(
  [selectTickets, selectActivities, selectDashboardDate],
  (tickets, activities, dateKey): DashboardStatistics => {
    const resolvedTodayIds = new Set(
      activities
        .filter(
          (activity) =>
            activity.activityType === "ticket_resolved" &&
            getLocalDateKey(activity.createdAt) === dateKey,
        )
        .map((activity) => activity.ticketId),
    );

    const responseTimes = tickets
      .filter((ticket) => ticket.firstResponseAt !== null)
      .map(
        (ticket) =>
          (Date.parse(ticket.firstResponseAt!) - Date.parse(ticket.createdAt)) /
          60000,
      )
      .filter((minutes) => Number.isFinite(minutes) && minutes >= 0);

    const averageResponseTime =
      responseTimes.length > 0
        ? Math.round(
            responseTimes.reduce((total, minutes) => total + minutes, 0) /
              responseTimes.length,
          )
        : null;

    return {
      openTickets: tickets.filter((ticket) => ticket.status === "open").length,

      highPriorityTickets: tickets.filter(
        (ticket) =>
          ["high", "urgent"].includes(ticket.priority) &&
          ACTIVE_TICKET_STATUSES.includes(ticket.status),
      ).length,

      waitingForCustomer: tickets.filter(
        (ticket) => ticket.status === "waiting_for_customer",
      ).length,

      resolvedToday: resolvedTodayIds.size,

      averageResponseTime,
    };
  },
);

/* ========================== STATUS DISTRIBUTION ========================== */

const STATUS_CHART_COLORS: Record<TicketStatus, string> = {
  open: "#3B82F6",
  in_progress: "#F59E0B",
  waiting_for_customer: "#8B5CF6",
  resolved: "#10B981",
  closed: "#64748B",
};

export const selectTicketStatusDistribution = createSelector(
  [selectTickets],
  (tickets) =>
    (Object.keys(TICKET_STATUS_CONFIG) as TicketStatus[]).map((status) => ({
      status,
      name: TICKET_STATUS_CONFIG[status].label,
      value: tickets.filter((ticket) => ticket.status === status).length,
      fill: STATUS_CHART_COLORS[status],
    })),
);

/* ========================== LAST SEVEN DAYS ========================== */

export const selectWeeklyTicketTrends = createSelector(
  [selectTickets, selectActivities, selectDashboardDate],
  (tickets, activities, dateKey) => {
    const [year, month, day] = dateKey.split("-").map(Number);
    const endDate = new Date(year, month - 1, day);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(endDate);
      date.setDate(endDate.getDate() - (6 - index));

      const currentDateKey = getLocalDateKey(date);

      const received = tickets.filter(
        (ticket) => getLocalDateKey(ticket.createdAt) === currentDateKey,
      ).length;

      const resolved = new Set(
        activities
          .filter(
            (activity) =>
              activity.activityType === "ticket_resolved" &&
              getLocalDateKey(activity.createdAt) === currentDateKey,
          )
          .map((activity) => activity.ticketId),
      ).size;

      return {
        date: currentDateKey,
        day: date.toLocaleDateString("en", { weekday: "short" }),
        received,
        resolved,
      };
    });
  },
);

/* ========================== RECENT TICKETS ========================== */

export const selectRecentTickets = createSelector(
  [selectTicketInboxItems],
  (tickets) =>
    [...tickets]
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
      .slice(0, 8),
);

/* ========================== URGENT TICKETS ========================== */

export const selectUrgentTickets = createSelector(
  [selectTicketInboxItems],
  (tickets) =>
    tickets
      .filter(
        (ticket) =>
          ticket.priority === "urgent" &&
          ACTIVE_TICKET_STATUSES.includes(ticket.status),
      )
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)),
);

/* ========================== WORKSPACE SUMMARY ========================== */

export const selectDashboardWorkspaceSummary = createSelector(
  [selectTickets, selectAgents],
  (tickets, agents) => {
    const activeTickets = tickets.filter((ticket) => ACTIVE_TICKET_STATUSES.includes(ticket.status));

    return {
      totalTickets: tickets.length,
      activeTickets: activeTickets.length,
      unassignedTickets: activeTickets.filter((ticket) => ticket.assignedAgentId === null).length,
      onlineAgents: agents.filter((agent) => agent.availability === "online").length,
      totalAgents: agents.length,
    };
  }
);

/* ========================== AGENT WORKLOAD ========================== */

export const selectAgentWorkload = createSelector(
  [selectAgents, selectTickets],
  (agents, tickets) => {
    return agents.map((agent) => {
      const assignedTickets = tickets.filter((ticket) => ticket.assignedAgentId === agent.agentId);
      const activeTickets = assignedTickets.filter((ticket) => ACTIVE_TICKET_STATUSES.includes(ticket.status));

      return {
        ...agent,
        totalAssigned: assignedTickets.length,
        activeTickets: activeTickets.length,
        openTickets: activeTickets.filter((ticket) => ticket.status === "open").length,
        inProgressTickets: activeTickets.filter((ticket) => ticket.status === "in_progress").length,
        waitingTickets: activeTickets.filter((ticket) => ticket.status === "waiting_for_customer").length,
        urgentTickets: activeTickets.filter((ticket) => ticket.priority === "urgent").length,
        resolvedTickets: assignedTickets.filter((ticket) => ticket.status === "resolved").length,
        closedTickets: assignedTickets.filter((ticket) => ticket.status === "closed").length,
      };
    }).sort((a, b) => b.activeTickets - a.activeTickets || a.name.localeCompare(b.name));
  }
);

export type AgentWorkloadItem = ReturnType<typeof selectAgentWorkload>[number];

/* ========================== PRIORITY SUMMARY ========================== */

export const selectDashboardPrioritySummary = createSelector(
  [selectTickets],
  (tickets) => {
    const activeTickets = tickets.filter((ticket) => ACTIVE_TICKET_STATUSES.includes(ticket.status));

    return {
      low: activeTickets.filter((ticket) => ticket.priority === "low").length,
      medium: activeTickets.filter((ticket) => ticket.priority === "medium").length,
      high: activeTickets.filter((ticket) => ticket.priority === "high").length,
      urgent: activeTickets.filter((ticket) => ticket.priority === "urgent").length,
    };
  }
);