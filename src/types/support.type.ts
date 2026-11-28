export {};

import type { Ticket, TicketFilters, TicketSortOption } from "./ticket.type";
import type { Customer } from "./customer.type";
import type { Agent } from "./agent.type";
import type { Message } from "./message.type";
import type { Activity } from "./activity.type";

export interface SupportState {
  tickets: Ticket[];
  customers: Customer[];
  agents: Agent[];
  messages: Message[];
  activities: Activity[];
  currentAgentId: string;
}

export type MobileWorkspaceView = "inbox" | "conversation";

export interface SupportUiState {
  selectedTicketId: string | null;
  filters: TicketFilters;
  sortBy: TicketSortOption;
  mobileView: MobileWorkspaceView;
  customerPanelOpen: boolean;
}

export interface DashboardStatistics {
  openTickets: number;
  highPriorityTickets: number;
  waitingForCustomer: number;
  resolvedToday: number;
  averageResponseTime: number | null;
}

export interface ConversationMessageEntry {
  type: "message";
  id: string;
  createdAt: string;
  data: Message;
}

export interface ConversationActivityEntry {
  type: "activity";
  id: string;
  createdAt: string;
  data: Activity;
}

export type ConversationEntry = ConversationMessageEntry | ConversationActivityEntry;
