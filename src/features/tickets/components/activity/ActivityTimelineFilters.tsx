"use client";

import { Search, X, RotateCcw, SlidersHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import {
  ACTIVITY_CATEGORY_OPTIONS,
  ACTIVITY_SORT_OPTIONS,
  DEFAULT_ACTIVITY_FILTERS,
} from "../../constants/activity.constants";

import type {
  ActivityCategory, ActivitySortOption, ActivityTimelineFilters as Filters,
} from "../../types/activity-timeline.type";

interface ActivityTimelineFiltersProps {
  filters: Filters;
  totalCount: number;
  filteredCount: number;
  onChange: (filters: Filters) => void;
}

export default function ActivityTimelineFilters({
  filters, totalCount, filteredCount, onChange,
}: ActivityTimelineFiltersProps) {
  const hasFilters =
    filters.searchQuery.trim() !== "" ||
    filters.category !== "all" ||
    filters.sortBy !== "newest";

  const updateFilters = (changes: Partial<Filters>) => {
    onChange({ ...filters, ...changes });
  };

  return (
    <div className="space-y-3 rounded-xl border border-border bg-card p-3">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={filters.searchQuery}
          onChange={(event) => updateFilters({ searchQuery: event.target.value })}
          placeholder="Search activities..."
          aria-label="Search ticket activity"
          className="h-9 bg-background pl-9 pr-9 text-xs shadow-none"
        />

        {filters.searchQuery && (
          <button
            type="button"
            aria-label="Clear activity search"
            onClick={() => updateFilters({ searchQuery: "" })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
        <Select
          value={filters.category}
          onValueChange={(value) => updateFilters({ category: value as ActivityCategory })}
        >
          <SelectTrigger aria-label="Filter activity category" className="h-9! w-full min-w-0 text-xs shadow-none">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            {ACTIVITY_CATEGORY_OPTIONS.map(({ value, label }) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.sortBy}
          onValueChange={(value) => updateFilters({ sortBy: value as ActivitySortOption })}
        >
          <SelectTrigger aria-label="Sort activity" className="h-9! w-full min-w-0 text-xs shadow-none">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            {ACTIVITY_SORT_OPTIONS.map(({ value, label }) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Filter Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>{filteredCount} of {totalCount} activities</span>
        </div>

        {hasFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onChange({ ...DEFAULT_ACTIVITY_FILTERS })}
            className="h-6 gap-1.5 px-2 text-[10px] text-muted-foreground"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Filters
          </Button>
        )}
      </div>
    </div>
  );
}