import { z } from "zod";
import type { SupportState } from "@/types/support.type";

const idSchema = z.string().min(1);
const timestampSchema = z.string().datetime({ offset: true });

const customerSchema = z.object({
  customerId: idSchema,
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string(),
  company: z.string(),
  avatar: z.string().nullable(),
  customerSince: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

const agentSchema = z.object({
  agentId: idSchema,
  name: z.string().min(1),
  email: z.string().email(),
  avatar: z.string().nullable(),
  role: z.enum(["support_agent", "senior_agent", "team_lead"]),
  availability: z.enum(["online", "away", "busy", "offline"]),
});

const ticketSchema = z.object({
  ticketId: idSchema,
  customerId: idSchema,
  assignedAgentId: idSchema.nullable(),
  subject: z.string().min(1),
  status: z.enum(["open", "in_progress", "waiting_for_customer", "resolved", "closed"]),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  isUnread: z.boolean(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
  firstResponseAt: timestampSchema.nullable(),
  resolvedAt: timestampSchema.nullable(),
  closedAt: timestampSchema.nullable(),
});

const attachmentSchema = z.object({
  attachmentId: idSchema,
  fileName: z.string(),
  fileType: z.string(),
  fileSize: z.number().int().nonnegative(),
  url: z.string().nullable(),
});

const messageSchema = z.object({
  messageId: idSchema,
  ticketId: idSchema,
  senderId: idSchema,
  messageType: z.enum(["customer", "agent", "internal_note"]),
  content: z.string(),
  createdAt: timestampSchema,
  attachments: z.array(attachmentSchema),
});

const activitySchema = z.object({
  activityId: idSchema,
  ticketId: idSchema,
  actorId: idSchema.nullable(),
  actorType: z.enum(["customer", "agent", "system"]),
  activityType: z.enum([
    "ticket_created",
    "ticket_assigned",
    "ticket_reassigned",
    "ticket_unassigned",
    "status_changed",
    "priority_changed",
    "agent_replied",
    "customer_replied",
    "internal_note_added",
    "ticket_resolved",
    "ticket_closed",
    "ticket_reopened",
  ]),
  description: z.string(),
  previousValue: z.string().nullable(),
  newValue: z.string().nullable(),
  createdAt: timestampSchema,
});

export const supportStateSchema = z.object({
  tickets: z.array(ticketSchema),
  customers: z.array(customerSchema),
  agents: z.array(agentSchema),
  messages: z.array(messageSchema),
  activities: z.array(activitySchema),
  currentAgentId: idSchema,
}) satisfies z.ZodType<SupportState>;

export const persistedSupportSchema = z.object({
  version: z.number().int(),
  savedAt: timestampSchema,
  state: supportStateSchema,
});

export function hasValidSupportReferences(state: SupportState): boolean {
  const customerIds = new Set(state.customers.map((item) => item.customerId));
  const agentIds = new Set(state.agents.map((item) => item.agentId));
  const ticketIds = new Set(state.tickets.map((item) => item.ticketId));
  const messageIds = new Set(state.messages.map((item) => item.messageId));
  const activityIds = new Set(state.activities.map((item) => item.activityId));

  if (
    customerIds.size !== state.customers.length ||
    agentIds.size !== state.agents.length ||
    ticketIds.size !== state.tickets.length ||
    messageIds.size !== state.messages.length ||
    activityIds.size !== state.activities.length
  ) return false;

  if (!agentIds.has(state.currentAgentId)) return false;

  const ticketMap = new Map(state.tickets.map((ticket) => [ticket.ticketId, ticket]));

  const validTickets = state.tickets.every((ticket) =>
    customerIds.has(ticket.customerId) &&
    (ticket.assignedAgentId === null || agentIds.has(ticket.assignedAgentId))
  );

  const validMessages = state.messages.every((message) => {
    const ticket = ticketMap.get(message.ticketId);

    if (!ticket) return false;

    return message.messageType === "customer"
      ? message.senderId === ticket.customerId
      : agentIds.has(message.senderId);
  });

  const validActivities = state.activities.every((activity) => {
    const ticket = ticketMap.get(activity.ticketId);

    if (!ticket) return false;
    if (activity.actorType === "system") return true;

    return activity.actorType === "agent"
      ? activity.actorId !== null && agentIds.has(activity.actorId)
      : activity.actorId === ticket.customerId;
  });

  return validTickets && validMessages && validActivities;
}