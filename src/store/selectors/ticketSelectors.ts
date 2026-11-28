import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "../store";

import {
  ACTIVE_TICKET_STATUSES,
  ALL_AGENTS_FILTER,
  UNASSIGNED_AGENT_FILTER,
  TICKET_PRIORITY_ORDER,
} from "@/constants/ticket.constants";

/* ========================== BASE SELECTORS ========================== */

export const selectTickets = (state: RootState) => state.support.tickets;
export const selectCustomers = (state: RootState) => state.support.customers;
export const selectAgents = (state: RootState) => state.support.agents;
export const selectMessages = (state: RootState) => state.support.messages;
export const selectActivities = (state: RootState) => state.support.activities;
export const selectCurrentAgentId = (state: RootState) =>
  state.support.currentAgentId;

export const selectTicketFilters = (state: RootState) => state.ui.filters;
export const selectTicketSortBy = (state: RootState) => state.ui.sortBy;
export const selectSelectedTicketId = (state: RootState) =>
  state.ui.selectedTicketId;
export const selectMobileView = (state: RootState) => state.ui.mobileView;
export const selectCustomerPanelOpen = (state: RootState) =>
  state.ui.customerPanelOpen;

/* ========================== ENTITY LOOKUP MAPS ========================== */

export const selectCustomerMap = createSelector(
  [selectCustomers],
  (customers) =>
    Object.fromEntries( 
      customers.map((customer) => [customer.customerId, customer]),
    ),
);

export const selectAgentMap = createSelector([selectAgents], (agents) =>
  Object.fromEntries(agents.map((agent) => [agent.agentId, agent])),
);

/* ========================== CURRENT AGENT ========================== */

export const selectCurrentAgent = createSelector(
  [selectAgentMap, selectCurrentAgentId],
  (agents, currentAgentId) => agents[currentAgentId] ?? null,
);

/* ========================== SELECTED TICKET ========================== */

export const selectSelectedTicket = createSelector(
  [selectTickets, selectSelectedTicketId],
  (tickets, ticketId) =>
    tickets.find((ticket) => ticket.ticketId === ticketId) ?? null,
);

export const selectSelectedTicketCustomer = createSelector(
  [selectSelectedTicket, selectCustomerMap],
  (ticket, customers) =>
    ticket ? (customers[ticket.customerId] ?? null) : null,
);

export const selectSelectedTicketAgent = createSelector(
  [selectSelectedTicket, selectAgentMap],
  (ticket, agents) =>
    ticket?.assignedAgentId ? (agents[ticket.assignedAgentId] ?? null) : null,
);

/* ========================== TICKET MESSAGE PREVIEWS ========================== */

export const selectLatestMessageMap = createSelector(
  [selectMessages],
  (messages) => {
    const latestMessages: Record<string, (typeof messages)[number]> = {};

    for (const message of messages) {
      if (message.messageType === "internal_note") continue;

      const current = latestMessages[message.ticketId];

      if (
        !current ||
        Date.parse(message.createdAt) >= Date.parse(current.createdAt)
      ) {
        latestMessages[message.ticketId] = message;
      }
    }

    return latestMessages;
  },
);

export const selectMessageCountMap = createSelector(
  [selectMessages],
  (messages) => {
    const counts: Record<string, number> = {};

    for (const message of messages) {
      counts[message.ticketId] = (counts[message.ticketId] ?? 0) + 1;
    }

    return counts;
  },
);

/* ========================== TICKET INBOX DATA ========================== */

export const selectTicketInboxItems = createSelector(
  [
    selectTickets,
    selectCustomerMap,
    selectAgentMap,
    selectLatestMessageMap,
    selectMessageCountMap,
  ],
  (tickets, customers, agents, latestMessages, messageCounts) =>
    tickets.map((ticket) => ({
      ...ticket,
      customer: customers[ticket.customerId] ?? null,
      assignedAgent: ticket.assignedAgentId
        ? (agents[ticket.assignedAgentId] ?? null)
        : null,
      latestMessage: latestMessages[ticket.ticketId] ?? null,
      messageCount: messageCounts[ticket.ticketId] ?? 0,
    })),
);

export type TicketInboxItem = ReturnType<typeof selectTicketInboxItems>[number];

/* ========================== FILTERED TICKETS ========================== */

export const selectFilteredTickets = createSelector(
  [selectTicketInboxItems, selectTicketFilters, selectTicketSortBy],
  (tickets, filters, sortBy) => {
    const search = filters.searchQuery.trim().toLowerCase();

    const result = tickets.filter((ticket) => {
      const matchesSearch =
        !search ||
        [
          ticket.ticketId,
          ticket.subject,
          ticket.customer?.name,
          ticket.customer?.email,
          ticket.customer?.company,
          ticket.assignedAgent?.name,
          ticket.latestMessage?.content,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(search);

      const matchesStatus =
        filters.status === "all" || ticket.status === filters.status;

      const matchesPriority =
        filters.priority === "all" || ticket.priority === filters.priority;

      const matchesAgent =
        filters.assignedAgentId === ALL_AGENTS_FILTER ||
        (filters.assignedAgentId === UNASSIGNED_AGENT_FILTER &&
          ticket.assignedAgentId === null) ||
        ticket.assignedAgentId === filters.assignedAgentId;

      const matchesUnread = !filters.unreadOnly || ticket.isUnread;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesAgent &&
        matchesUnread
      );
    });

    return result.sort((a, b) => {
      if (sortBy === "priority") {
        const priorityDifference =
          TICKET_PRIORITY_ORDER[b.priority] - TICKET_PRIORITY_ORDER[a.priority];

        if (priorityDifference !== 0) return priorityDifference;
      }

      const activityDifference =
        Date.parse(b.updatedAt) - Date.parse(a.updatedAt);

      return sortBy === "oldest" ? -activityDifference : activityDifference;
    });
  },
);

/* ========================== INBOX COUNTS ========================== */

export const selectInboxCounts = createSelector([selectTickets], (tickets) => ({
  all: tickets.length,
  unread: tickets.filter((ticket) => ticket.isUnread).length,
  open: tickets.filter((ticket) => ticket.status === "open").length,
  inProgress: tickets.filter((ticket) => ticket.status === "in_progress")
    .length,
  waitingForCustomer: tickets.filter(
    (ticket) => ticket.status === "waiting_for_customer",
  ).length,
  resolved: tickets.filter((ticket) => ticket.status === "resolved").length,
  closed: tickets.filter((ticket) => ticket.status === "closed").length,
  unassigned: tickets.filter((ticket) => ticket.assignedAgentId === null)
    .length,
  active: tickets.filter((ticket) =>
    ACTIVE_TICKET_STATUSES.includes(ticket.status),
  ).length,
}));
