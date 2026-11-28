
"use client";

import { useState } from "react";
import {
  CircleCheck, CircleX, RotateCcw, Ellipsis, Mail, Copy,
} from "lucide-react";
import { toast } from "sonner";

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

import { useAppDispatch } from "@/store/hooks";
import { markTicketAsUnread } from "@/store/slices/supportSlice";
import { useTicketActions } from "../../hooks/useTicketActions";

import TicketActionDialog from "./TicketActionDialog";

import type { Ticket } from "@/types/ticket.type";

type LifecycleAction = "close" | "reopen";

interface TicketLifecycleActionsProps {
  ticket: Ticket;
}

export default function TicketLifecycleActions({ ticket }: TicketLifecycleActionsProps) {
  const dispatch = useAppDispatch();

  const {
    handleResolveTicket,
    handleCloseTicket,
    handleReopenTicket,
  } = useTicketActions();

  const [pendingAction, setPendingAction] = useState<LifecycleAction | null>(null);

  const isResolved = ticket.status === "resolved";
  const isClosed = ticket.status === "closed";
  const isActive = !isResolved && !isClosed;

  const handleConfirm = () => {
    if (pendingAction === "close") {
      handleCloseTicket(ticket.ticketId);
    }

    if (pendingAction === "reopen") {
      handleReopenTicket(ticket.ticketId);
    }

    setPendingAction(null);
  };

  const handleMarkUnread = () => {
    dispatch(markTicketAsUnread(ticket.ticketId));
    toast.success("Ticket marked as unread.");
  };

  const handleCopyTicketId = async () => {
    try {
      await navigator.clipboard.writeText(ticket.ticketId);
      toast.success("Ticket ID copied to clipboard.");
    } catch {
      toast.error("Unable to copy the ticket ID.");
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {isActive && (
          <Button
            size="sm"
            onClick={() => handleResolveTicket(ticket.ticketId)}
            className="h-8 gap-1.5 bg-emerald-600 px-3 text-xs text-white shadow-none hover:bg-emerald-700"
          >
            <CircleCheck className="h-3.5 w-3.5" />
            Resolve Ticket
          </Button>
        )}

        {!isClosed && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPendingAction("close")}
            className="h-8 gap-1.5 px-3 text-xs shadow-none"
          >
            <CircleX className="h-3.5 w-3.5 text-muted-foreground" />
            Close Ticket
          </Button>
        )}

        {(isResolved || isClosed) && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPendingAction("reopen")}
            className="h-8 gap-1.5 border-primary/30 px-3 text-xs text-primary shadow-none hover:bg-primary/5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reopen Ticket
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="More ticket actions"
                className="h-8 w-8 text-muted-foreground"
              >
                <Ellipsis className="h-4 w-4" />
              </Button>
            }
          />

          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs">
                Ticket Actions
              </DropdownMenuLabel>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onSelect={handleMarkUnread}
              disabled={ticket.isUnread}
              className="gap-2 text-xs"
            >
              <Mail className="h-4 w-4 text-muted-foreground" />
              Mark as unread
            </DropdownMenuItem>

            <DropdownMenuItem
              onSelect={handleCopyTicketId}
              className="gap-2 text-xs"
            >
              <Copy className="h-4 w-4 text-muted-foreground" />
              Copy ticket ID
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <TicketActionDialog
        open={pendingAction !== null}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title={pendingAction === "close" ? "Close this ticket?" : "Reopen this ticket?"}
        description={
          pendingAction === "close"
            ? `Are you sure you want to close ticket ${ticket.ticketId}? Its history will remain available, but new replies and notes will be disabled until the ticket is reopened.`
            : `Ticket ${ticket.ticketId} will return to Open status. You will be able to continue responding to the customer and managing the issue.`
        }
        confirmLabel={pendingAction === "close" ? "Close Ticket" : "Reopen Ticket"}
        variant={pendingAction === "close" ? "destructive" : "default"}
        onConfirm={handleConfirm}
      />
    </>
  );
}
