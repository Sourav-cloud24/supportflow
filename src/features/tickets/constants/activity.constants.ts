import type { ActivityType } from "@/types/activity.type";
import type {
  ActivityCategory, ActivitySortOption, ActivityTimelineFilters,
} from "../types/activity-timeline.type";

export const ACTIVITY_CATEGORY_MAP: Record<ActivityType, Exclude<ActivityCategory, "all">> = {
  ticket_created: "lifecycle",
  ticket_assigned: "assignment",
  ticket_reassigned: "assignment",
  ticket_unassigned: "assignment",
  status_changed: "lifecycle",
  priority_changed: "priority",
  agent_replied: "messages",
  customer_replied: "messages",
  internal_note_added: "notes",
  ticket_resolved: "lifecycle",
  ticket_closed: "lifecycle",
  ticket_reopened: "lifecycle",
};

export const ACTIVITY_CATEGORY_OPTIONS: { value: ActivityCategory; label: string }[] = [
  { value: "all", label: "All Activities" },
  { value: "lifecycle", label: "Ticket Lifecycle" },
  { value: "assignment", label: "Assignments" },
  { value: "messages", label: "Messages & Replies" },
  { value: "notes", label: "Internal Notes" },
  { value: "priority", label: "Priority Changes" },
];

export const ACTIVITY_SORT_OPTIONS: { value: ActivitySortOption; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
];

export const DEFAULT_ACTIVITY_FILTERS: ActivityTimelineFilters = {
  searchQuery: "",
  category: "all",
  sortBy: "newest",
};