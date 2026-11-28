
import type { Metadata } from "next";
import TicketWorkspace from "@/features/tickets/components/TicketWorkspace";

export const metadata: Metadata = {
  title: "Ticket Inbox",
  description: "Manage customer tickets, conversations and support requests.",
};

export default function TicketsPage() {
  return <TicketWorkspace />;
}
