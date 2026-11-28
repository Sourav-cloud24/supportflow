
"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  TICKET_STATUS_CONFIG,
  TICKET_STATUS_OPTIONS,
  ACTIVE_TICKET_STATUSES,
} from "@/constants/ticket.constants";

import { useTicketActions } from "../../hooks/useTicketActions";
import type { Ticket, TicketStatus } from "@/types/ticket.type";
import TicketActionDialog from "./TicketActionDialog";
import { cn } from "@/lib/utils";

interface TicketStatusDropdownProps {
  ticket: Ticket;
  disabled?: boolean;
}

export default function TicketStatusDropdown({
  ticket,
  disabled = false,
}: TicketStatusDropdownProps) {
  const { handleStatusChange } = useTicketActions();
  const [pendingStatus, setPendingStatus] = useState<TicketStatus | null>(null);

  const config = TICKET_STATUS_CONFIG[ticket.status];

  const handleSelectStatus = (status: TicketStatus) => {
    if (status === ticket.status) return;

    const isCompleted = ["resolved", "closed"].includes(ticket.status);
    const isReopening = isCompleted && ACTIVE_TICKET_STATUSES.includes(status);

    if (status === "closed" || isReopening) {
      setPendingStatus(status);
      return;
    }

    handleStatusChange(ticket.ticketId, status);
  };

  const handleConfirm = () => {
    if (!pendingStatus) return;

    handleStatusChange(ticket.ticketId, pendingStatus);
    setPendingStatus(null);
  };

  const isClosing = pendingStatus === "closed";

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              disabled={disabled}
              aria-label={`Change ticket status. Current status: ${config.label}`}
              className={cn(
                "inline-flex h-8 min-w-0 max-w-full items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors hover:opacity-80 disabled:opacity-50",
                config.className
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 shrink-0 rounded-full",
                  config.dotClassName
                )}
              />
              <span className="truncate">{config.label}</span>
              <ChevronDown className="h-3 w-3 shrink-0 opacity-70" />
            </button>
          }
        />

        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              Change ticket status
            </DropdownMenuLabel>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          {TICKET_STATUS_OPTIONS.map(({ value, label }) => {
            const optionConfig = TICKET_STATUS_CONFIG[value];

            return (
              <DropdownMenuItem
                key={value}
                onSelect={() => handleSelectStatus(value)}
                className="flex min-h-9 items-center gap-2.5 text-xs"
              >
                <span
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    optionConfig.dotClassName
                  )}
                />

                <span className="flex-1">{label}</span>

                {ticket.status === value && (
                  <Check className="h-4 w-4 text-primary" />
                )}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      <TicketActionDialog
        open={pendingStatus !== null}
        onOpenChange={(open) => {
          if (!open) setPendingStatus(null);
        }}
        title={isClosing ? "Close this ticket?" : "Reopen this ticket?"}
        description={
          isClosing
            ? `Ticket ${ticket.ticketId} will be closed. New messages cannot be added until the ticket is reopened. Its conversation and activity history will remain available.`
            : `Ticket ${ticket.ticketId} will return to ${
                pendingStatus
                  ? TICKET_STATUS_CONFIG[pendingStatus].label
                  : "an active status"
              }. Its previous history will be preserved.`
        }
        confirmLabel={isClosing ? "Close Ticket" : "Reopen Ticket"}
        variant={isClosing ? "destructive" : "default"}
        onConfirm={handleConfirm}
      />
    </>
  );
}
