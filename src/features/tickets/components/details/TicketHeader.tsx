
"use client";

import {
  ArrowLeft, CalendarDays, PanelRight, Clock3, LockKeyhole,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import UserAvatar from "@/components/common/UserAvatar";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectSelectedTicket, selectSelectedTicketCustomer,
} from "@/store/selectors/ticketSelectors";

import { setMobileView, setCustomerPanelOpen } from "@/store/slices/uiSlice";

import { formatTicketDate, formatTicketDateTime } from "../../utils/ticket.utils";

import TicketStatusDropdown from "./TicketStatusDropdown";
import TicketPriorityDropdown from "./TicketPriorityDropdown";
import TicketAssignmentDropdown from "./TicketAssignmentDropdown";
import TicketLifecycleActions from "./TicketLifecycleActions";

export default function TicketHeader() {
  const dispatch = useAppDispatch();

  const ticket = useAppSelector(selectSelectedTicket);
  const customer = useAppSelector(selectSelectedTicketCustomer);

  if (!ticket) return null;

  const isClosed = ticket.status === "closed";

  return (
    <header className="shrink-0 space-y-3.5 border-b border-border bg-card px-4 py-4 sm:px-5">
      {/* Ticket Identity */}
      <div className="flex items-start gap-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Back to ticket inbox"
          onClick={() => dispatch(setMobileView("inbox"))}
          className="h-8 w-8 shrink-0 text-muted-foreground lg:hidden"
        >
          <ArrowLeft className="h-[18px] w-[18px]" />
        </Button>

        <UserAvatar
          name={customer?.name ?? "Unknown Customer"}
          avatar={customer?.avatar}
          size="lg"
          className="hidden sm:inline-flex"
        />

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-muted-foreground">
            {ticket.ticketId}
          </p>

          <h2 className="mt-0.5 break-words text-base font-semibold leading-6 tracking-tight sm:text-lg">
            {ticket.subject}
          </h2>

          <p className="mt-1 truncate text-xs text-muted-foreground">
            {customer?.name ?? "Unknown Customer"}
          </p>
        </div>

        <Button
          variant="outline"
          size="icon"
          aria-label="Open customer details"
          title="Customer details"
          onClick={() => dispatch(setCustomerPanelOpen(true))}
          className="h-8 w-8 shrink-0 text-muted-foreground 2xl:hidden"
        >
          <PanelRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Ticket Metadata */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5 shrink-0" />
          <span>Created {formatTicketDate(ticket.createdAt)}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <Clock3 className="h-3.5 w-3.5 shrink-0" />
          <span>Updated {formatTicketDateTime(ticket.updatedAt)}</span>
        </div>
      </div>

      {/* Interactive Ticket Attributes */}
      <div key={ticket.ticketId} className="flex flex-wrap items-end gap-2.5">
        <div className="min-w-0 space-y-1.5">
          <p className="text-[10px] font-medium text-muted-foreground">Status</p>
          <TicketStatusDropdown ticket={ticket} />
        </div>

        <div className="space-y-1.5">
          <p className="text-[10px] font-medium text-muted-foreground">Priority</p>
          <TicketPriorityDropdown ticket={ticket} />
        </div>

        <div className="min-w-0 space-y-1.5">
          <p className="text-[10px] font-medium text-muted-foreground">Assigned Agent</p>
          <TicketAssignmentDropdown ticket={ticket} />
        </div>
      </div>

      {/* Ticket Lifecycle Actions */}
      <div className="border-t border-border/70 pt-3">
        <TicketLifecycleActions key={ticket.ticketId} ticket={ticket} />
      </div>

      {/* Closed Ticket Information */}
      {isClosed && (
        <div className="flex items-start gap-2 rounded-lg border border-border bg-muted/50 p-2.5">
          <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />

          <p className="text-[11px] leading-4 text-muted-foreground">
            This ticket is closed. Reopen it to continue the conversation.
          </p>
        </div>
      )}
    </header>
  );
}
