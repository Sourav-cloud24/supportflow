
import customersData from "./customers.json";
import agentsData from "./agents.json";
import ticketsData from "./tickets.json";
import messagesData from "./messages.json";
import activitiesData from "./activities.json";

import type { Customer } from "@/types/customer.type";
import type { Agent } from "@/types/agent.type";
import type { Ticket } from "@/types/ticket.type";
import type { Message } from "@/types/message.type";
import type { Activity } from "@/types/activity.type";
import type { SupportState } from "@/types/support.type";

/* ========================== MOCK DATA ========================== */

export const mockCustomers = customersData as Customer[];
export const mockAgents = agentsData as Agent[];
export const mockTickets = ticketsData as Ticket[];
export const mockMessages = messagesData as Message[];
export const mockActivities = activitiesData as Activity[];

export const CURRENT_AGENT_ID = "AGT-001";

/* ========================== INITIAL SUPPORT STATE ========================== */

export function createInitialSupportState(): SupportState {
  return structuredClone({
    customers: mockCustomers,
    agents: mockAgents,
    tickets: mockTickets,
    messages: mockMessages,
    activities: mockActivities,
    currentAgentId: CURRENT_AGENT_ID,
  });
}
