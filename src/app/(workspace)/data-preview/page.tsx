
import type { Metadata } from "next";
import { Users, Headset, Inbox, MessageSquare, Activity, UserRound } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import StatusBadge from "@/components/common/StatusBadge";
import PriorityBadge from "@/components/common/PriorityBadge";
import UserAvatar from "@/components/common/UserAvatar";

import { mockCustomers, mockAgents, mockTickets, mockMessages, mockActivities } from "@/data";

export const metadata: Metadata = {
  title: "Mock Data Preview",
};

/* ========================== PAGE COMPONENT ========================== */

export default function DataPreviewPage() {
  const metrics = [
    { label: "Customers", value: mockCustomers.length, icon: Users },
    { label: "Support Agents", value: mockAgents.length, icon: Headset },
    { label: "Tickets", value: mockTickets.length, icon: Inbox },
    { label: "Messages", value: mockMessages.length, icon: MessageSquare },
    { label: "Activities", value: mockActivities.length, icon: Activity },
  ];

  return (
    <div className="page-container space-y-6">

      {/* Page Header */}
      <div>
        <p className="text-xs font-medium text-primary">DEVELOPMENT PREVIEW</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Mock Data Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Verify the generated support dataset and its relationships.
        </p>
      </div>

      {/* Dataset Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="gap-0 py-0 shadow-none">
            <CardContent className="p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">{label}</p>
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <p className="mt-3 text-3xl font-semibold tabular-nums">{value}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Support Agents */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Support Team</h2>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {mockAgents.map((agent) => (
            <Card key={agent.agentId} className="gap-0 py-0 shadow-none">
              <CardContent className="flex items-center gap-3 p-4">
                <UserAvatar name={agent.name} avatar={agent.avatar} availability={agent.availability} size="lg" />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{agent.name}</p>
                  <p className="truncate text-xs capitalize text-muted-foreground">
                    {agent.role.replaceAll("_", " ")}
                  </p>
                  <p className="mt-1 text-[11px] capitalize text-muted-foreground">{agent.availability}</p>
                </div>

                <span className="text-xs text-muted-foreground">{agent.agentId}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Ticket Preview */}
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Support Tickets</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Showing the latest 12 generated tickets.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {mockTickets.slice(0, 12).map((ticket) => {
            const customer = mockCustomers.find((item) => item.customerId === ticket.customerId);
            const agent = mockAgents.find((item) => item.agentId === ticket.assignedAgentId);

            const ticketMessages = mockMessages.filter(
              (message) => message.ticketId === ticket.ticketId && message.messageType !== "internal_note"
            );

            const latestMessage = ticketMessages.at(-1);

            return (
              <Card key={ticket.ticketId} className="gap-0 py-0 shadow-none transition-shadow hover:shadow-sm">
                <CardContent className="space-y-3 p-4">

                  {/* Customer */}
                  <div className="flex items-center gap-3">
                    <UserAvatar name={customer?.name ?? "Unknown Customer"} avatar={customer?.avatar} />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{customer?.name ?? "Unknown Customer"}</p>
                      <p className="text-[11px] text-muted-foreground">#{ticket.ticketId}</p>
                    </div>

                    {ticket.isUnread && (
                      <span title="Unread ticket" className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                    )}
                  </div>

                  {/* Ticket Information */}
                  <div>
                    <h3 className="truncate text-sm font-semibold">{ticket.subject}</h3>
                    <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-muted-foreground">
                      {latestMessage?.content ?? "No conversation available."}
                    </p>
                  </div>

                  {/* Status and Priority */}
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                  </div>

                  {/* Assignment */}
                  <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
                    <div className="flex min-w-0 items-center gap-2">
                      {agent ? (
                        <>
                          <UserAvatar name={agent.name} avatar={agent.avatar} size="sm" />
                          <span className="truncate text-xs text-muted-foreground">{agent.name}</span>
                        </>
                      ) : (
                        <>
                          <UserRound className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">Unassigned</span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MessageSquare className="h-3.5 w-3.5" />
                      {ticketMessages.length}
                    </div>
                  </div>

                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

    </div>
  );
}
