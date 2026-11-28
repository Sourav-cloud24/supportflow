
import type { TicketStatus, TicketPriority, TicketFilters, TicketSortOption } from "@/types/ticket.type";
import type { AgentAvailability, AgentRole } from "@/types/agent.type";
import type { ActivityType } from "@/types/activity.type";

interface DisplayConfig {
  label: string;
  className: string;
  dotClassName: string;
}

/* ========================== TICKET STATUS ========================== */

export const TICKET_STATUS_CONFIG: Record<TicketStatus, DisplayConfig> = {
  open: {
    label: "Open",
    className: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300",
    dotClassName: "bg-blue-500",
  },
  in_progress: {
    label: "In Progress",
    className: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300",
    dotClassName: "bg-amber-500",
  },
  waiting_for_customer: {
    label: "Waiting for Customer",
    className: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300",
    dotClassName: "bg-violet-500",
  },
  resolved: {
    label: "Resolved",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300",
    dotClassName: "bg-emerald-500",
  },
  closed: {
    label: "Closed",
    className: "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-500/20 dark:bg-slate-500/10 dark:text-slate-300",
    dotClassName: "bg-slate-500",
  },
};

/* ========================== TICKET PRIORITY ========================== */

export const TICKET_PRIORITY_CONFIG: Record<TicketPriority, DisplayConfig> = {
  low: {
    label: "Low",
    className: "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-500/20 dark:bg-slate-500/10 dark:text-slate-300",
    dotClassName: "bg-slate-400",
  },
  medium: {
    label: "Medium",
    className: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300",
    dotClassName: "bg-blue-500",
  },
  high: {
    label: "High",
    className: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300",
    dotClassName: "bg-amber-500",
  },
  urgent: {
    label: "Urgent",
    className: "border-red-200 bg-red-50 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300",
    dotClassName: "bg-red-500",
  },
};

export const TICKET_PRIORITY_ORDER: Record<TicketPriority, number> = {
  low: 1,
  medium: 2,
  high: 3,
  urgent: 4,
};

/* ========================== SELECT OPTIONS ========================== */

export const TICKET_STATUS_OPTIONS = (Object.keys(TICKET_STATUS_CONFIG) as TicketStatus[]).map((value) => ({
  value,
  label: TICKET_STATUS_CONFIG[value].label,
}));

export const TICKET_PRIORITY_OPTIONS = (Object.keys(TICKET_PRIORITY_CONFIG) as TicketPriority[]).map((value) => ({
  value,
  label: TICKET_PRIORITY_CONFIG[value].label,
}));

export const TICKET_SORT_OPTIONS: { value: TicketSortOption; label: string }[] = [
  { value: "latest", label: "Latest Activity" },
  { value: "oldest", label: "Oldest First" },
  { value: "priority", label: "Highest Priority" },
];

/* ========================== DEFAULT FILTERS ========================== */

export const ALL_AGENTS_FILTER = "all";
export const UNASSIGNED_AGENT_FILTER = "unassigned";

export const DEFAULT_TICKET_FILTERS: TicketFilters = {
  searchQuery: "",
  status: "all",
  priority: "all",
  assignedAgentId: ALL_AGENTS_FILTER,
  unreadOnly: false,
};

export const ACTIVE_TICKET_STATUSES: TicketStatus[] = [
  "open",
  "in_progress",
  "waiting_for_customer",
];

/* ========================== AGENT AVAILABILITY ========================== */

export const AGENT_AVAILABILITY_CONFIG: Record<AgentAvailability, DisplayConfig> = {
  online: {
    label: "Online",
    className: "text-emerald-600 dark:text-emerald-400",
    dotClassName: "bg-emerald-500",
  },
  away: {
    label: "Away",
    className: "text-amber-600 dark:text-amber-400",
    dotClassName: "bg-amber-500",
  },
  busy: {
    label: "Busy",
    className: "text-red-600 dark:text-red-400",
    dotClassName: "bg-red-500",
  },
  offline: {
    label: "Offline",
    className: "text-slate-500 dark:text-slate-400",
    dotClassName: "bg-slate-400",
  },
};

export const AGENT_ROLE_LABELS: Record<AgentRole, string> = {
  support_agent: "Support Agent",
  senior_agent: "Senior Agent",
  team_lead: "Team Lead",
};

/* ========================== ACTIVITY LABELS ========================== */

export const ACTIVITY_TYPE_LABELS: Record<ActivityType, string> = {
  ticket_created: "Ticket Created",
  ticket_assigned: "Ticket Assigned",
  ticket_reassigned: "Ticket Reassigned",
  ticket_unassigned: "Ticket Unassigned",
  status_changed: "Status Changed",
  priority_changed: "Priority Changed",
  agent_replied: "Agent Replied",
  customer_replied: "Customer Replied",
  internal_note_added: "Internal Note Added",
  ticket_resolved: "Ticket Resolved",
  ticket_closed: "Ticket Closed",
  ticket_reopened: "Ticket Reopened",
};