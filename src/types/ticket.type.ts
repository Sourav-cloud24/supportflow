
export type TicketStatus = "open" | "in_progress" | "waiting_for_customer" | "resolved" | "closed";

export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface Ticket {
  ticketId: string;
  customerId: string;
  assignedAgentId: string | null;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  isUnread: boolean;
  createdAt: string;
  updatedAt: string;
  firstResponseAt: string | null;
  resolvedAt: string | null;
  closedAt: string | null;
}

export interface TicketFilters {
  searchQuery: string;
  status: TicketStatus | "all";
  priority: TicketPriority | "all";
  assignedAgentId: string;
  unreadOnly: boolean;
}

export type TicketSortOption = "latest" | "oldest" | "priority";
