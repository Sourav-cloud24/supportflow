import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import { createInitialSupportState } from "@/data";
import { MAX_MESSAGE_LENGTH } from "@/features/tickets/constants/conversation.constants";
import { TICKET_STATUS_CONFIG, TICKET_PRIORITY_CONFIG } from "@/constants/ticket.constants";

import type { SupportState } from "@/types/support.type";
import type { Ticket, TicketStatus, TicketPriority } from "@/types/ticket.type";
import type { Activity, ActivityType } from "@/types/activity.type";
import type { Message, MessageType, CreateMessagePayload } from "@/types/message.type";

import { selectTicket } from "./uiSlice";

/* ========================== TYPES ========================== */

interface ActionMetadata {
  activityId: string;
  createdAt: string;
}

interface TicketActionPayload {
  ticketId: string;
  actorId: string;
}

interface UpdateStatusPayload extends TicketActionPayload {
  status: TicketStatus;
}

interface UpdatePriorityPayload extends TicketActionPayload {
  priority: TicketPriority;
}

interface AssignTicketPayload extends TicketActionPayload {
  agentId: string | null;
}

interface CreateActivityParams {
  ticketId: string;
  actorId: string;
  activityType: ActivityType;
  description: string;
  previousValue?: string | null;
  newValue?: string | null;
}

/* ========================== HELPERS ========================== */

function createActionMetadata(): ActionMetadata {
  return {
    activityId: `ACT-${nanoid()}`,
    createdAt: new Date().toISOString(),
  };
}

function findTicket(state: SupportState, ticketId: string) {
  return state.tickets.find((ticket) => ticket.ticketId === ticketId);
}

function findAgent(state: SupportState, agentId: string | null) {
  return state.agents.find((agent) => agent.agentId === agentId);
}

function addActivity(state: SupportState, params: CreateActivityParams, meta: ActionMetadata) {
  const activity: Activity = {
    activityId: meta.activityId,
    ticketId: params.ticketId,
    actorId: params.actorId,
    actorType: "agent",
    activityType: params.activityType,
    description: params.description,
    previousValue: params.previousValue ?? null,
    newValue: params.newValue ?? null,
    createdAt: meta.createdAt,
  };

  state.activities.push(activity);
}

function updateTicketTimestamp(ticket: Ticket, createdAt: string) {
  ticket.updatedAt = createdAt;
}

/* ========================== STATUS OPERATIONS ========================== */

function applyTicketStatus(state: SupportState, payload: UpdateStatusPayload, meta: ActionMetadata) {
  const { ticketId, actorId, status } = payload;
  const ticket = findTicket(state, ticketId);

  if (!ticket || !findAgent(state, actorId) || ticket.status === status) return;

  const previousStatus = ticket.status;
  const wasCompleted = previousStatus === "resolved" || previousStatus === "closed";
  const isActive = ["open", "in_progress", "waiting_for_customer"].includes(status);

  ticket.status = status;
  updateTicketTimestamp(ticket, meta.createdAt);

  if (status === "resolved") {
    ticket.resolvedAt = meta.createdAt;
    ticket.closedAt = null;
  }

  if (status === "closed") {
    ticket.closedAt = meta.createdAt;
  }

  if (isActive) {
    ticket.resolvedAt = null;
    ticket.closedAt = null;
  }

  let activityType: ActivityType = "status_changed";

  if (status === "resolved") {
    activityType = "ticket_resolved";
  } else if (status === "closed") {
    activityType = "ticket_closed";
  } else if (wasCompleted && isActive) {
    activityType = "ticket_reopened";
  }

  addActivity(state, {
    ticketId,
    actorId,
    activityType,
    previousValue: previousStatus,
    newValue: status,
    description: `Ticket status changed from ${TICKET_STATUS_CONFIG[previousStatus].label} to ${TICKET_STATUS_CONFIG[status].label}.`,
  }, meta);
}

/* ========================== MESSAGE OPERATIONS ========================== */

function applyMessage(
  state: SupportState,
  payload: CreateMessagePayload & { messageId: string },
  messageType: MessageType,
  meta: ActionMetadata
) {
  const ticket = findTicket(state, payload.ticketId);
  const sender = findAgent(state, payload.senderId);
  const content = payload.content.trim();

  if (!ticket || !sender || !content || ticket.status === "closed") return;
  if (content.length > MAX_MESSAGE_LENGTH) return;

  const message: Message = {
    messageId: payload.messageId,
    ticketId: payload.ticketId,
    senderId: payload.senderId,
    messageType,
    content,
    attachments: payload.attachments ?? [],
    createdAt: meta.createdAt,
  };

  state.messages.push(message);
  updateTicketTimestamp(ticket, meta.createdAt);

  if (messageType === "agent" && !ticket.firstResponseAt) {
    ticket.firstResponseAt = meta.createdAt;
  }

  addActivity(state, {
    ticketId: payload.ticketId,
    actorId: payload.senderId,
    activityType: messageType === "internal_note"
      ? "internal_note_added"
      : "agent_replied",
    description: messageType === "internal_note"
      ? `${sender.name} added an internal note.`
      : `${sender.name} replied to the customer.`,
  }, meta);
}

/* ========================== SUPPORT SLICE ========================== */

const supportSlice = createSlice({
  name: "support",
  initialState: createInitialSupportState,

  reducers: {

    /* ========================== RESTORE SAVED STATE ========================== */

    restoreSupportState(_state, action: PayloadAction<SupportState>) {
      return action.payload;
    },

    /* ========================== MARK TICKET AS READ ========================== */

    markTicketAsRead(state, action: PayloadAction<string>) {
      const ticket = findTicket(state, action.payload);

      if (ticket) {
        ticket.isUnread = false;
      }
    },

    /* ========================== MARK TICKET AS UNREAD ========================== */

    markTicketAsUnread(state, action: PayloadAction<string>) {
      const ticket = findTicket(state, action.payload);

      if (ticket) {
        ticket.isUnread = true;
      }
    },

    /* ========================== UPDATE TICKET STATUS ========================== */

    updateTicketStatus: {
      prepare(payload: UpdateStatusPayload) {
        return { payload, meta: createActionMetadata() };
      },

      reducer(state, action: PayloadAction<UpdateStatusPayload, string, ActionMetadata>) {
        applyTicketStatus(state, action.payload, action.meta);
      },
    },

    /* ========================== UPDATE TICKET PRIORITY ========================== */

    updateTicketPriority: {
      prepare(payload: UpdatePriorityPayload) {
        return { payload, meta: createActionMetadata() };
      },

      reducer(state, action: PayloadAction<UpdatePriorityPayload, string, ActionMetadata>) {
        const { ticketId, actorId, priority } = action.payload;
        const ticket = findTicket(state, ticketId);

        if (!ticket || !findAgent(state, actorId) || ticket.priority === priority) return;

        const previousPriority = ticket.priority;

        ticket.priority = priority;
        updateTicketTimestamp(ticket, action.meta.createdAt);

        addActivity(state, {
          ticketId,
          actorId,
          activityType: "priority_changed",
          previousValue: previousPriority,
          newValue: priority,
          description: `Ticket priority changed from ${TICKET_PRIORITY_CONFIG[previousPriority].label} to ${TICKET_PRIORITY_CONFIG[priority].label}.`,
        }, action.meta);
      },
    },

    /* ========================== ASSIGN / REASSIGN / UNASSIGN ========================== */

    assignTicket: {
      prepare(payload: AssignTicketPayload) {
        return { payload, meta: createActionMetadata() };
      },

      reducer(state, action: PayloadAction<AssignTicketPayload, string, ActionMetadata>) {
        const { ticketId, actorId, agentId } = action.payload;
        const ticket = findTicket(state, ticketId);

        if (!ticket || !findAgent(state, actorId) || ticket.assignedAgentId === agentId) return;
        if (agentId !== null && !findAgent(state, agentId)) return;

        const previousAgentId = ticket.assignedAgentId;
        const previousAgent = findAgent(state, previousAgentId);
        const nextAgent = findAgent(state, agentId);

        ticket.assignedAgentId = agentId;
        updateTicketTimestamp(ticket, action.meta.createdAt);

        let activityType: ActivityType;
        let description: string;

        if (agentId === null) {
          activityType = "ticket_unassigned";
          description = `Ticket unassigned from ${previousAgent?.name ?? "the previous agent"}.`;
        } else if (previousAgentId === null) {
          activityType = "ticket_assigned";
          description = `Ticket assigned to ${nextAgent?.name}.`;
        } else {
          activityType = "ticket_reassigned";
          description = `Ticket reassigned from ${previousAgent?.name ?? "Unknown Agent"} to ${nextAgent?.name}.`;
        }

        addActivity(state, {
          ticketId,
          actorId,
          activityType,
          description,
          previousValue: previousAgentId,
          newValue: agentId,
        }, action.meta);
      },
    },

    /* ========================== SEND CUSTOMER REPLY ========================== */

    sendReply: {
      prepare(payload: CreateMessagePayload) {
        return {
          payload: { ...payload, messageId: `MSG-${nanoid()}` },
          meta: createActionMetadata(),
        };
      },

      reducer(state, action: PayloadAction<CreateMessagePayload & { messageId: string }, string, ActionMetadata>) {
        applyMessage(state, action.payload, "agent", action.meta);
      },
    },

    /* ========================== ADD INTERNAL NOTE ========================== */

    addInternalNote: {
      prepare(payload: CreateMessagePayload) {
        return {
          payload: { ...payload, messageId: `MSG-${nanoid()}` },
          meta: createActionMetadata(),
        };
      },

      reducer(state, action: PayloadAction<CreateMessagePayload & { messageId: string }, string, ActionMetadata>) {
        applyMessage(state, action.payload, "internal_note", action.meta);
      },
    },

    /* ========================== RESOLVE TICKET ========================== */

    resolveTicket: {
      prepare(payload: TicketActionPayload) {
        return { payload, meta: createActionMetadata() };
      },

      reducer(state, action: PayloadAction<TicketActionPayload, string, ActionMetadata>) {
        applyTicketStatus(state, { ...action.payload, status: "resolved" }, action.meta);
      },
    },

    /* ========================== CLOSE TICKET ========================== */

    closeTicket: {
      prepare(payload: TicketActionPayload) {
        return { payload, meta: createActionMetadata() };
      },

      reducer(state, action: PayloadAction<TicketActionPayload, string, ActionMetadata>) {
        applyTicketStatus(state, { ...action.payload, status: "closed" }, action.meta);
      },
    },

    /* ========================== REOPEN TICKET ========================== */

    reopenTicket: {
      prepare(payload: TicketActionPayload) {
        return { payload, meta: createActionMetadata() };
      },

      reducer(state, action: PayloadAction<TicketActionPayload, string, ActionMetadata>) {
        const ticket = findTicket(state, action.payload.ticketId);

        if (!ticket || !["resolved", "closed"].includes(ticket.status)) return;

        applyTicketStatus(state, { ...action.payload, status: "open" }, action.meta);
      },
    },

    /* ========================== RESET APPLICATION DATA ========================== */

    resetSupportData: {
      prepare() {
        return { payload: createInitialSupportState() };
      },

      reducer(_state, action: PayloadAction<SupportState>) {
        return action.payload;
      },
    },
  },

  /* ========================== EXTRA REDUCERS ========================== */

  extraReducers: (builder) => {

    /* Automatically mark selected tickets as read */

    builder.addCase(selectTicket, (state, action) => {
      if (!action.payload) return;

      const ticket = findTicket(state, action.payload);

      if (ticket) {
        ticket.isUnread = false;
      }
    });
  },
});

/* ========================== ACTION EXPORTS ========================== */

export const {
  restoreSupportState,
  markTicketAsRead,
  markTicketAsUnread,
  updateTicketStatus,
  updateTicketPriority,
  assignTicket,
  sendReply,
  addInternalNote,
  resolveTicket,
  closeTicket,
  reopenTicket,
  resetSupportData,
} = supportSlice.actions;

/* ========================== REDUCER EXPORT ========================== */

export default supportSlice.reducer;