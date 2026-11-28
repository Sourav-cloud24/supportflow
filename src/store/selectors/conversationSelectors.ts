import { createSelector } from "@reduxjs/toolkit";

import type { ConversationEntry } from "@/types/support.type";
import type { ActivityType } from "@/types/activity.type";

import {
  selectMessages,
  selectActivities,
  selectSelectedTicketId,
} from "./ticketSelectors";

/* ========================== SELECTED TICKET MESSAGES ========================== */

export const selectTicketMessages = createSelector(
  [selectMessages, selectSelectedTicketId],
  (messages, ticketId) => {
    if (!ticketId) return [];

    return messages
      .filter((message) => message.ticketId === ticketId)
      .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
  },
);

/* ========================== SELECTED TICKET ACTIVITIES ========================== */

export const selectTicketActivities = createSelector(
  [selectActivities, selectSelectedTicketId],
  (activities, ticketId) => {
    if (!ticketId) return [];

    return activities
      .filter((activity) => activity.ticketId === ticketId)
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  },
);

/* ========================== CONVERSATION SYSTEM EVENTS ========================== */

const CONVERSATION_ACTIVITY_TYPES: ActivityType[] = [
  "ticket_created",
  "ticket_assigned",
  "ticket_reassigned",
  "ticket_unassigned",
  "status_changed",
  "priority_changed",
  "ticket_resolved",
  "ticket_closed",
  "ticket_reopened",
];

export const selectConversationActivities = createSelector(
  [selectTicketActivities],
  (activities) =>
    activities.filter((activity) =>
      CONVERSATION_ACTIVITY_TYPES.includes(activity.activityType),
    ),
);

/* ========================== COMBINED CONVERSATION ========================== */

export const selectConversationEntries = createSelector(
  [selectTicketMessages, selectConversationActivities],
  (messages, activities): ConversationEntry[] => {
    const entries: ConversationEntry[] = [
      ...messages.map((message) => ({
        type: "message" as const,
        id: message.messageId,
        createdAt: message.createdAt,
        data: message,
      })),

      ...activities.map((activity) => ({
        type: "activity" as const,
        id: activity.activityId,
        createdAt: activity.createdAt,
        data: activity,
      })),
    ];

    return entries.sort((a, b) => {
      const difference = Date.parse(a.createdAt) - Date.parse(b.createdAt);

      if (difference !== 0) return difference;
      if (a.type === b.type) return 0;

      return a.type === "activity" ? -1 : 1;
    });
  },
);

/* ========================== CONVERSATION COUNTS ========================== */

export const selectConversationCounts = createSelector(
  [selectTicketMessages, selectTicketActivities],
  (messages, activities) => ({
    totalMessages: messages.length,
    customerMessages: messages.filter(
      (message) => message.messageType === "customer",
    ).length,
    agentMessages: messages.filter((message) => message.messageType === "agent")
      .length,
    internalNotes: messages.filter(
      (message) => message.messageType === "internal_note",
    ).length,
    totalActivities: activities.length,
  }),
);
