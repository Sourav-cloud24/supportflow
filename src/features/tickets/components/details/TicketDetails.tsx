"use client";

import { useState } from "react";
import { MessageSquareText } from "lucide-react";

import { Tabs, TabsContent } from "@/components/ui/tabs";
import EmptyState from "@/components/common/EmptyState";

import { useAppSelector } from "@/store/hooks";
import {
  selectSelectedTicket,
  selectSelectedTicketCustomer,
} from "@/store/selectors/ticketSelectors";

import type { Ticket } from "@/types/ticket.type";
import type { TicketDetailsTab } from "../../types/activity-timeline.type";

import TicketHeader from "./TicketHeader";
import TicketDetailsTabs from "./TicketDetailsTabs";

import TicketConversation from "../conversation/TicketConversation";
import MessageComposer from "../conversation/MessageComposer";
import ClosedTicketBanner from "../conversation/ClosedTicketBanner";
import ActivityTimeline from "../activity/ActivityTimeline";

/* ========================== TICKET DETAILS ========================== */

export default function TicketDetails() {
  const ticket = useAppSelector(selectSelectedTicket);
  const customer = useAppSelector(selectSelectedTicketCustomer);

  if (!ticket) {
    return (
      <section
        aria-label="Ticket details"
        className="flex h-full min-h-0 flex-col items-center justify-center bg-background"
      >
        <EmptyState
          icon={MessageSquareText}
          title="Select a conversation"
          description="Choose a ticket from your inbox to view its messages, respond to customers and manage the support request."
        />
      </section>
    );
  }

  return (
    <SelectedTicketDetails
      key={ticket.ticketId}
      ticket={ticket}
      customerName={customer?.name ?? "Customer"}
    />
  );
}

/* ========================== SELECTED TICKET WORKSPACE ========================== */

interface SelectedTicketDetailsProps {
  ticket: Ticket;
  customerName: string;
}

function SelectedTicketDetails({
  ticket,
  customerName,
}: SelectedTicketDetailsProps) {
  const [activeTab, setActiveTab] = useState<TicketDetailsTab>("conversation");

  const isClosed = ticket.status === "closed";

  return (
    <section
      aria-label="Selected ticket workspace"
      className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-background"
    >
      {/* Persistent Ticket Header */}
      <TicketHeader />

      {/* Ticket Workspace Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as TicketDetailsTab)}
        className="flex min-h-0 min-w-0 flex-1 flex-col gap-0 overflow-hidden"
      >
        <TicketDetailsTabs />

        {/* Conversation Tab */}
        <TabsContent
          value="conversation"
          className="m-0 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden data-[state=inactive]:hidden"
        >
          <TicketConversation
            ticketId={ticket.ticketId}
            isActive={activeTab === "conversation"}
          />

          {isClosed ? (
            <ClosedTicketBanner ticketId={ticket.ticketId} />
          ) : (
            <MessageComposer
              ticketId={ticket.ticketId}
              customerName={customerName}
            />
          )}
        </TabsContent>

        {/* Activity Timeline Tab */}
        <TabsContent
          value="activity"
          className="m-0 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden data-[state=inactive]:hidden"
        >
          <ActivityTimeline />
        </TabsContent>
      </Tabs>
    </section>
  );
}
