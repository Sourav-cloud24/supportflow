
"use client";

import { useCallback, useEffect, useState } from "react";
import { Inbox, SearchX, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import EmptyState from "@/components/common/EmptyState";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectFilteredTickets, selectSelectedTicketId,
  selectInboxCounts,
} from "@/store/selectors/ticketSelectors";
import { selectTicket, resetFilters } from "@/store/slices/uiSlice";

import TicketInboxHeader from "./TicketInboxHeader";
import TicketFilters from "./TicketFilters";
import TicketSortDropdown from "./TicketSortDropdown";
import TicketCard from "./TicketCard";

export default function TicketInbox() {
  const dispatch = useAppDispatch();

  const tickets = useAppSelector(selectFilteredTickets);
  const selectedTicketId = useAppSelector(selectSelectedTicketId);
  const counts = useAppSelector(selectInboxCounts);

  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const updateTime = () => setNow(Date.now());

    updateTime();

    const interval = window.setInterval(updateTime, 60000);

    return () => window.clearInterval(interval);
  }, []);

  const handleSelectTicket = useCallback((ticketId: string) => {
    dispatch(selectTicket(ticketId));
  }, [dispatch]);

  const handleResetFilters = () => {
    dispatch(resetFilters());
  };

  return (
    <section aria-label="Ticket inbox" className="flex h-full min-h-0 w-full min-w-0 flex-col bg-card">
      <TicketInboxHeader />
      <TicketFilters />

      {/* Result Count and Sorting */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-4 py-2">
        <p className="text-[11px] font-medium text-muted-foreground">
          {tickets.length} of {counts.all} tickets
        </p>

        <TicketSortDropdown />
      </div>

      {/* Scrollable Ticket List */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2.5">
        {tickets.length > 0 ? (
          <div className="space-y-2">
            {tickets.map((ticket) => (
              <TicketCard
                key={ticket.ticketId}
                ticket={ticket}
                isSelected={selectedTicketId === ticket.ticketId}
                now={now}
                onSelect={handleSelectTicket}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={counts.all === 0 ? Inbox : SearchX}
            title={counts.all === 0 ? "No support tickets" : "No matching tickets"}
            description={
              counts.all === 0
                ? "Customer support requests will appear in this inbox."
                : "Try another search or adjust your filters to find matching tickets."
            }
            action={counts.all > 0 ? (
              <Button variant="outline" size="sm" onClick={handleResetFilters} className="gap-2">
                <RotateCcw className="h-3.5 w-3.5" />
                Clear Filters
              </Button>
            ) : undefined}
          />
        )}
      </div>

      {/* Inbox Footer */}
      <div className="flex h-9 shrink-0 items-center justify-between border-t border-border px-4 text-[10px] text-muted-foreground">
        <span>{counts.unread} unread tickets</span>
        <span>{counts.active} active tickets</span>
      </div>
    </section>
  );
}
