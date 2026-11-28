"use client";

import { useMemo, useState } from "react";
import { ChevronRight, History, Ticket as TicketIcon, SearchX } from "lucide-react";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import StatusBadge from "@/components/common/StatusBadge";
import PriorityBadge from "@/components/common/PriorityBadge";

import { TICKET_STATUS_OPTIONS } from "@/constants/ticket.constants";
import { formatTicketDate } from "@/features/tickets/utils/ticket.utils";

import type { Ticket, TicketStatus } from "@/types/ticket.type";

interface CustomerTicketHistoryProps {
  tickets: Ticket[];
  onSelectTicket: (ticketId: string) => void;
}

export default function CustomerTicketHistory({ tickets, onSelectTicket }: CustomerTicketHistoryProps) {
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "all">("all");
  const [showAll, setShowAll] = useState(false);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => statusFilter === "all" || ticket.status === statusFilter);
  }, [tickets, statusFilter]);

  const visibleTickets = showAll ? filteredTickets : filteredTickets.slice(0, 4);

  if (!tickets.length) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-muted/20 px-3 py-5 text-center">
        <History className="h-6 w-6 text-muted-foreground/60" />

        <p className="mt-2 text-xs font-medium">No previous tickets</p>

        <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
          This is the customer's first support request.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* History Filter */}
      <div className="space-y-1.5">
        <Select
          value={statusFilter}
          onValueChange={(value) => {
            setStatusFilter(value as TicketStatus | "all");
            setShowAll(false);
          }}
        >
          <SelectTrigger aria-label="Filter previous tickets by status" className="h-8! w-full text-xs shadow-none">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>

            {TICKET_STATUS_OPTIONS.map(({ value, label }) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <p className="text-[10px] text-muted-foreground">
          {filteredTickets.length} of {tickets.length} previous tickets
        </p>
      </div>

      {/* Previous Tickets */}
      <div className="space-y-2">
        {visibleTickets.map((ticket) => (
          <button
            key={ticket.ticketId}
            type="button"
            onClick={() => onSelectTicket(ticket.ticketId)}
            className="group flex w-full items-start gap-2.5 rounded-xl border border-border bg-card p-3 text-left transition-colors hover:border-primary/25 hover:bg-primary/5"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted">
              <TicketIcon className="h-3.5 w-3.5 text-muted-foreground" />
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="text-[10px] font-medium text-muted-foreground">
                {ticket.ticketId}
              </p>

              <p className="line-clamp-2 text-xs font-semibold leading-5">
                {ticket.subject}
              </p>

              <div className="flex flex-wrap items-center gap-1">
                <StatusBadge status={ticket.status} className="px-1.5 py-0.5 text-[9px]" />
                <PriorityBadge priority={ticket.priority} className="px-1.5 py-0.5 text-[9px]" />
              </div>

              <p className="text-[10px] text-muted-foreground">
                Updated {formatTicketDate(ticket.updatedAt)}
              </p>
            </div>

            <ChevronRight className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
          </button>
        ))}
      </div>

      {/* Empty Filter Result */}
      {filteredTickets.length === 0 && (
        <div className="flex flex-col items-center rounded-lg bg-muted/40 px-3 py-5 text-center">
          <SearchX className="h-5 w-5 text-muted-foreground" />

          <p className="mt-2 text-xs font-medium">No matching tickets</p>

          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className="mt-2 text-[11px] font-medium text-primary hover:underline"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* Show More / Less */}
      {filteredTickets.length > 4 && (
        <button
          type="button"
          onClick={() => setShowAll((previous) => !previous)}
          className="w-full rounded-lg border border-border py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
        >
          {showAll ? "Show less" : `Show all ${filteredTickets.length} tickets`}
        </button>
      )}
    </div>
  );
}