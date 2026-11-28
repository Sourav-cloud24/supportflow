
"use client";

import { memo } from "react";
import { MessageSquare, UserRound } from "lucide-react";

import UserAvatar from "@/components/common/UserAvatar";
import StatusBadge from "@/components/common/StatusBadge";
import PriorityBadge from "@/components/common/PriorityBadge";

import type { TicketInboxItem } from "@/store/selectors/ticketSelectors";
import { formatTicketActivityTime, formatTicketDateTime } from "../../utils/ticket.utils";
import { cn } from "@/lib/utils";

interface TicketCardProps {
  ticket: TicketInboxItem;
  isSelected: boolean;
  now: number | null;
  onSelect: (ticketId: string) => void;
}

function TicketCard({ ticket, isSelected, now, onSelect }: TicketCardProps) {
  const customerName = ticket.customer?.name ?? "Unknown Customer";
  const agent = ticket.assignedAgent;

  const activityTime = now === null ? "—" : formatTicketActivityTime(ticket.updatedAt, now);

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      aria-label={`${ticket.ticketId}, ${ticket.subject}, ${ticket.isUnread ? "Unread" : "Read"}`}
      onClick={() => onSelect(ticket.ticketId)}
      className={cn(
        "group relative w-full space-y-2.5 overflow-hidden rounded-xl border p-3 text-left transition-colors",
        isSelected
          ? "border-primary/30 bg-primary/5"
          : "border-border bg-card hover:border-primary/20 hover:bg-muted/40"
      )}
    >
      {/* Selected Indicator */}
      {isSelected && (
        <span className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-primary" />
      )}

      {/* Customer and Ticket Metadata */}
      <div className="flex items-center gap-2.5">
        <UserAvatar name={customerName} avatar={ticket.customer?.avatar} size="md" />

        <div className="min-w-0 flex-1">
          <p className={cn(
            "truncate text-xs text-foreground",
            ticket.isUnread ? "font-bold" : "font-semibold"
          )}>
            {customerName}
          </p>

          <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
            {ticket.ticketId}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1">
          <span
            title={now === null ? undefined : formatTicketDateTime(ticket.updatedAt)}
            className="text-[10px] font-medium text-muted-foreground"
          >
            {activityTime}
          </span>

          {ticket.isUnread && (
            <span title="Unread ticket" className="h-2 w-2 rounded-full bg-primary" />
          )}
        </div>
      </div>

      {/* Ticket Subject and Preview */}
      <div className="space-y-1">
        <h3 className={cn(
          "line-clamp-1 text-[13px] leading-5 text-foreground",
          ticket.isUnread ? "font-bold" : "font-semibold"
        )}>
          {ticket.subject}
        </h3>

        <p className="line-clamp-2 min-h-8 text-[11px] leading-4 text-muted-foreground">
          {ticket.latestMessage?.content ?? "No conversation available."}
        </p>
      </div>

      {/* Ticket Status and Priority */}
      <div className="flex flex-wrap items-center gap-1.5">
        <StatusBadge status={ticket.status} className="px-2 py-0.5 text-[10px]" />
        <PriorityBadge priority={ticket.priority} className="px-1.5 py-0.5 text-[10px]" />
      </div>

      {/* Assignment and Message Count */}
      <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-2.5">
        <div className="flex min-w-0 items-center gap-1.5">
          {agent ? (
            <>
              <UserAvatar name={agent.name} avatar={agent.avatar} size="sm" className="[&_[data-slot=avatar]]:size-5" />

              <span className="truncate text-[11px] font-medium text-muted-foreground">
                {agent.name}
              </span>
            </>
          ) : (
            <>
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted">
                <UserRound className="h-3 w-3 text-muted-foreground" />
              </div>

              <span className="text-[11px] text-muted-foreground">Unassigned</span>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground" title={`${ticket.messageCount} messages and notes`}>
          <MessageSquare className="h-3 w-3" strokeWidth={1.8} />
          <span>{ticket.messageCount}</span>
        </div>
      </div>
    </button>
  );
}

export default memo(TicketCard);
