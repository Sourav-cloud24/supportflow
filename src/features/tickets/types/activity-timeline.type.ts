import type { Activity } from "@/types/activity.type";

export type ActivityCategory = "all" | "lifecycle" | "assignment" | "messages" | "notes" | "priority";

export type ActivitySortOption = "newest" | "oldest";

export interface ActivityTimelineFilters {
  searchQuery: string;
  category: ActivityCategory;
  sortBy: ActivitySortOption;
}

export interface ActivityTimelineStatistics {
  totalEvents: number;
  lifecycleEvents: number;
  assignmentEvents: number;
  messageEvents: number;
  internalNotes: number;
  priorityChanges: number;
}

export interface ActivityDateGroup {
  date: string;
  activities: Activity[];
}

export type TicketDetailsTab = "conversation" | "activity";