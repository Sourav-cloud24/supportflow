
"use client";

import { Check, ChevronDown, Flag } from "lucide-react";

import { Button } from "@/components/ui/button";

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
  TICKET_PRIORITY_CONFIG,
  TICKET_PRIORITY_OPTIONS,
} from "@/constants/ticket.constants";
import { useTicketActions } from "../../hooks/useTicketActions";
import type { Ticket } from "@/types/ticket.type";
import { cn } from "@/lib/utils";

interface TicketPriorityDropdownProps {
  ticket: Ticket;
  disabled?: boolean;
}

export default function TicketPriorityDropdown({
  ticket,
  disabled = false,
}: TicketPriorityDropdownProps) {
  const { handlePriorityChange } = useTicketActions();
  const config = TICKET_PRIORITY_CONFIG[ticket.priority];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            disabled={disabled}
            aria-label={`Change ticket priority. Current priority: ${config.label}`}
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors hover:opacity-80 disabled:opacity-50",
              config.className,
            )}
          >
            <Flag className="h-3.5 w-3.5" strokeWidth={1.8} />
            {config.label}
            <ChevronDown className="h-3 w-3 opacity-70" />
          </Button>
        }
      />

      <DropdownMenuContent align="start" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-xs text-muted-foreground">
            Change priority
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {TICKET_PRIORITY_OPTIONS.map(({ value, label }) => {
          const optionConfig = TICKET_PRIORITY_CONFIG[value];

          return (
            <DropdownMenuItem
              key={value}
              onSelect={() => handlePriorityChange(ticket.ticketId, value)}
              className="flex min-h-9 items-center gap-2.5 text-xs"
            >
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-md border",
                  optionConfig.className,
                )}
              >
                <Flag className="h-3 w-3" strokeWidth={1.8} />
              </span>

              <span className="flex-1">{label}</span>

              {ticket.priority === value && (
                <Check className="h-4 w-4 text-primary" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
