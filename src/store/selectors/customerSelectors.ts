
import { createSelector } from "@reduxjs/toolkit";
import { ACTIVE_TICKET_STATUSES } from "@/constants/ticket.constants";

import {
  selectTickets,
  selectActivities,
  selectSelectedTicket,
  selectSelectedTicketCustomer,
} from "./ticketSelectors";

/* ========================== CUSTOMER TICKETS ========================== */

export const selectCustomerTickets = createSelector(
  [selectTickets, selectSelectedTicketCustomer],
  (tickets, customer) => {
    if (!customer) return [];

    return tickets
      .filter((ticket) => ticket.customerId === customer.customerId)
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  }
);

/* ========================== CUSTOMER STATISTICS ========================== */

export const selectCustomerStatistics = createSelector(
  [selectCustomerTickets],
  (tickets) => ({
    totalTickets: tickets.length,
    openTickets: tickets.filter((ticket) => ticket.status === "open").length,
    activeTickets: tickets.filter((ticket) => ACTIVE_TICKET_STATUSES.includes(ticket.status)).length,
    resolvedTickets: tickets.filter((ticket) => ticket.status === "resolved").length,
    closedTickets: tickets.filter((ticket) => ticket.status === "closed").length,
  })
);

/* ========================== PREVIOUS TICKETS ========================== */

export const selectCustomerPreviousTickets = createSelector(
  [selectCustomerTickets, selectSelectedTicket],
  (tickets, selectedTicket) =>
    tickets.filter((ticket) => ticket.ticketId !== selectedTicket?.ticketId)
);

/* ========================== CUSTOMER ACTIVITY ========================== */

export const selectCustomerRecentActivity = createSelector(
  [selectCustomerTickets, selectActivities],
  (tickets, activities) => {
    const ticketIds = new Set(tickets.map((ticket) => ticket.ticketId));

    return activities
      .filter((activity) => ticketIds.has(activity.ticketId))
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
      .slice(0, 10);
  }
);

/* ========================== CUSTOMER PROFILE ========================== */

export const selectCustomerProfile = createSelector(
  [
    selectSelectedTicketCustomer,
    selectCustomerStatistics,
    selectCustomerPreviousTickets,
    selectCustomerRecentActivity,
  ],
  (customer, statistics, previousTickets, recentActivity) => ({
    customer,
    statistics,
    previousTickets,
    recentActivity,
  })
);
