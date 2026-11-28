
"use client";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectMobileView, selectCustomerPanelOpen, selectSelectedTicket,
} from "@/store/selectors/ticketSelectors";
import { setCustomerPanelOpen } from "@/store/slices/uiSlice";

import TicketInbox from "./inbox/TicketInbox";
import TicketDetails from "./details/TicketDetails";
import CustomerPanel from "./details/CustomerPanel";

import { cn } from "@/lib/utils";

export default function TicketWorkspace() {
  const dispatch = useAppDispatch();

  const mobileView = useAppSelector(selectMobileView);
  const customerPanelOpen = useAppSelector(selectCustomerPanelOpen);
  const selectedTicket = useAppSelector(selectSelectedTicket);

  const showMobileConversation = mobileView === "conversation" && !!selectedTicket;

  return (
    <div className="flex h-full min-h-0 min-w-0 overflow-hidden bg-card">
      {/* Ticket Inbox Panel */}
      <div className={cn(
        "h-full min-h-0 w-full shrink-0 border-border lg:w-[300px] lg:border-r xl:w-[340px]",
        showMobileConversation ? "hidden lg:flex" : "flex"
      )}>
        <TicketInbox />
      </div>

      {/* Ticket Details Panel */}
      <div className={cn(
        "h-full min-h-0 min-w-0 flex-1 overflow-hidden",
        showMobileConversation ? "flex flex-col" : "hidden lg:flex lg:flex-col"
      )}>
        <TicketDetails />
      </div>

      {/* Desktop Customer Panel */}
      <aside className="hidden h-full min-h-0 w-[290px] shrink-0 overflow-hidden border-l border-border 2xl:block">
        <CustomerPanel />
      </aside>

      {/* Tablet and Mobile Customer Drawer */}
      <Sheet
        open={customerPanelOpen && !!selectedTicket}
        onOpenChange={(open) => dispatch(setCustomerPanelOpen(open))}
      >
        <SheetContent side="right" className="flex w-full max-w-[340px] flex-col gap-0 overflow-hidden p-0 sm:max-w-[340px]">
          <SheetHeader className="sr-only">
            <SheetTitle>Customer Details</SheetTitle>
            <SheetDescription>View customer information and previous support tickets.</SheetDescription>
          </SheetHeader>

          <div className="min-h-0 flex-1 overflow-hidden pt-8">
            <CustomerPanel />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
