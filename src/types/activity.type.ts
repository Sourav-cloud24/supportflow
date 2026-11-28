export type ActivityType =
  | "ticket_created"
  | "ticket_assigned"
  | "ticket_reassigned"
  | "ticket_unassigned"
  | "status_changed"
  | "priority_changed"
  | "agent_replied"
  | "customer_replied"
  | "internal_note_added"
  | "ticket_resolved"
  | "ticket_closed"
  | "ticket_reopened";

export type ActivityActorType = "customer" | "agent" | "system";

export interface Activity {
  activityId: string;
  ticketId: string;
  actorId: string | null;
  actorType: ActivityActorType;
  activityType: ActivityType;
  description: string;
  previousValue: string | null;
  newValue: string | null;
  createdAt: string;
}
