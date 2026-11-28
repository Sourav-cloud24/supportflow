"use client";

import { useMemo, useState } from "react";
import { Activity, SearchX, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import EmptyState from "@/components/common/EmptyState";

import { useAppSelector } from "@/store/hooks";
import { selectTicketActivities } from "@/store/selectors/conversationSelectors";
import { selectAgentMap, selectCustomerMap } from "@/store/selectors/ticketSelectors";

import { DEFAULT_ACTIVITY_FILTERS } from "../../constants/activity.constants";
import type { ActivityTimelineFilters as Filters } from "../../types/activity-timeline.type";

import {
  calculateActivityStatistics,
  filterActivities,
  groupActivitiesByDate,
} from "../../utils/activity.utils";

import ActivityTimelineHeader from "./ActivityTimelineHeader";
import ActivityTimelineFilters from "./ActivityTimelineFilters";
import ActivityTimelineItem from "./ActivityTimelineItem";
import ConversationDateSeparator from "../conversation/ConversationDateSeparator";

export default function ActivityTimeline() {
  const activities = useAppSelector(selectTicketActivities);
  const agents = useAppSelector(selectAgentMap);
  const customers = useAppSelector(selectCustomerMap);

  const [filters, setFilters] = useState<Filters>(() => ({ ...DEFAULT_ACTIVITY_FILTERS }));

  const statistics = useMemo(
    () => calculateActivityStatistics(activities),
    [activities]
  );

  const filteredActivities = useMemo(
    () => filterActivities(activities, filters, agents, customers),
    [activities, filters, agents, customers]
  );

  const dateGroups = useMemo(
    () => groupActivitiesByDate(filteredActivities),
    [filteredActivities]
  );

  const handleResetFilters = () => {
    setFilters({ ...DEFAULT_ACTIVITY_FILTERS });
  };

  return (
    <section
      aria-label="Ticket activity timeline"
      className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain bg-background"
    >
      <div className="mx-auto max-w-4xl space-y-5 px-3 py-5 sm:px-5 lg:px-6">
        {/* Timeline Statistics */}
        <ActivityTimelineHeader
          statistics={statistics}
          selectedCategory={filters.category}
          onCategoryChange={(category) => setFilters((previous) => ({ ...previous, category }))}
        />

        {/* Timeline Filters */}
        <ActivityTimelineFilters
          filters={filters}
          totalCount={activities.length}
          filteredCount={filteredActivities.length}
          onChange={setFilters}
        />

        {/* Timeline Entries */}
        {dateGroups.length > 0 ? (
          <div className="space-y-5">
            {dateGroups.map((group) => (
              <section key={group.date} aria-label={`Activities for ${group.date}`} className="space-y-3">
                <ConversationDateSeparator date={`${group.date}T00:00:00`} />

                <ol>
                  {group.activities.map((activity, index) => (
                    <ActivityTimelineItem
                      key={activity.activityId}
                      activity={activity}
                      isLast={index === group.activities.length - 1}
                    />
                  ))}
                </ol>
              </section>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={activities.length ? SearchX : Activity}
            title={activities.length ? "No matching activities" : "No ticket activity yet"}
            description={
              activities.length
                ? "Try changing your search or activity filters."
                : "Important ticket actions will appear in this timeline."
            }
            action={activities.length > 0 ? (
              <Button type="button" variant="outline" size="sm" onClick={handleResetFilters} className="gap-1.5">
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </Button>
            ) : undefined}
          />
        )}

        {/* Timeline Footer */}
        {dateGroups.length > 0 && (
          <div className="flex items-center justify-center gap-2 py-4 text-[11px] text-muted-foreground">
            <div className="h-px max-w-16 flex-1 bg-border" />
            <span>End of activity history</span>
            <div className="h-px max-w-16 flex-1 bg-border" />
          </div>
        )}
      </div>
    </section>
  );
}