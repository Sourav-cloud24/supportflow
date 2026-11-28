
"use client";

import { Search, X, SlidersHorizontal, RotateCcw } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectAgents, selectTicketFilters } from "@/store/selectors/ticketSelectors";
import {
  setSearchQuery, setStatusFilter, setPriorityFilter,
  setAgentFilter, setUnreadOnly, resetFilters,
} from "@/store/slices/uiSlice";

import {
  TICKET_STATUS_OPTIONS, TICKET_PRIORITY_OPTIONS,
  ALL_AGENTS_FILTER, UNASSIGNED_AGENT_FILTER,
} from "@/constants/ticket.constants";

import type { TicketStatus, TicketPriority } from "@/types/ticket.type";

export default function TicketFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectTicketFilters);
  const agents = useAppSelector(selectAgents);

  const activeFilterCount = [
    filters.status !== "all",
    filters.priority !== "all",
    filters.assignedAgentId !== ALL_AGENTS_FILTER,
    filters.unreadOnly,
  ].filter(Boolean).length;

  const hasFilters = activeFilterCount > 0 || filters.searchQuery.trim().length > 0;

  return (
    <div className="shrink-0 space-y-3 border-b border-border px-4 py-3">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={filters.searchQuery}
          onChange={(event) => dispatch(setSearchQuery(event.target.value))}
          placeholder="Search tickets..."
          aria-label="Search tickets"
          className="h-9 bg-background pl-9 pr-9 text-xs shadow-none"
        />

        {filters.searchQuery && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => dispatch(setSearchQuery(""))}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters

          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 px-1 text-[10px] font-semibold text-primary">
              {activeFilterCount}
            </span>
          )}
        </div>

        {hasFilters && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => dispatch(resetFilters())}
            className="h-6 gap-1 px-2 text-[11px] text-muted-foreground"
          >
            <RotateCcw className="h-3 w-3" />
            Clear
          </Button>
        )}
      </div>

      {/* Status and Priority */}
      <div className="grid grid-cols-2 gap-2">
        <Select
          value={filters.status}
          onValueChange={(value) => dispatch(setStatusFilter(value as TicketStatus | "all"))}
        >
          <SelectTrigger aria-label="Filter by ticket status" className="h-8! w-full min-w-0 text-xs shadow-none">
            <SelectValue placeholder="Status" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {TICKET_STATUS_OPTIONS.map(({ value, label }) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.priority}
          onValueChange={(value) => dispatch(setPriorityFilter(value as TicketPriority | "all"))}
        >
          <SelectTrigger aria-label="Filter by ticket priority" className="h-8! w-full min-w-0 text-xs shadow-none">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            {TICKET_PRIORITY_OPTIONS.map(({ value, label }) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Agent Filter */}
      <Select
        value={filters.assignedAgentId}
        onValueChange={(value) => dispatch(setAgentFilter(value))}
      >
        <SelectTrigger aria-label="Filter by assigned agent" className="h-8! w-full text-xs shadow-none">
          <SelectValue placeholder="Assigned Agent" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value={ALL_AGENTS_FILTER}>All Agents</SelectItem>
          <SelectItem value={UNASSIGNED_AGENT_FILTER}>Unassigned</SelectItem>

          {agents.map((agent) => (
            <SelectItem key={agent.agentId} value={agent.agentId}>
              {agent.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Unread Filter */}
      <div className="flex items-center gap-2">
        <Checkbox
          id="ticket-unread-filter"
          checked={filters.unreadOnly}
          onCheckedChange={(checked) => dispatch(setUnreadOnly(checked === true))}
        />

        <label htmlFor="ticket-unread-filter" className="cursor-pointer text-xs text-muted-foreground">
          Show unread tickets only
        </label>
      </div>
    </div>
  );
}
