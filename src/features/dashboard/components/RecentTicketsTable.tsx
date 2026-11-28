"use client";

import { ArrowUpRight, ChevronRight, Inbox, Clock3 } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

import UserAvatar from "@/components/common/UserAvatar";
import StatusBadge from "@/components/common/StatusBadge";
import PriorityBadge from "@/components/common/PriorityBadge";
import EmptyState from "@/components/common/EmptyState";

import { useAppSelector } from "@/store/hooks";
import { selectRecentTickets } from "@/store/selectors/dashboardSelectors";

import { formatTicketDateTime } from "@/features/tickets/utils/ticket.utils";
import { useDashboardNavigation } from "../hooks/useDashboardNavigation";

interface RecentTicketsTableProps {
  isReady: boolean;
}

export default function RecentTicketsTable({ isReady }: RecentTicketsTableProps) {
  const tickets = useAppSelector(selectRecentTickets);
  const { openInbox, openTicket } = useDashboardNavigation();

  return (
    <Card className="min-w-0 gap-0 overflow-hidden rounded-xl py-0 shadow-none">
      <CardContent className="p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4 sm:p-5">
          <div>
            <h2 className="text-sm font-semibold">Recent Tickets</h2>

            <p className="mt-1 text-[11px] text-muted-foreground">
              Latest customer support activity
            </p>
          </div>

          <Button type="button" variant="outline" size="sm" onClick={() => openInbox()} className="gap-1.5 text-xs shadow-none">
            View All Tickets
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        {tickets.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title="No recent tickets"
            description="Customer support tickets will appear here."
          />
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto xl:block">
              <Table className="min-w-[800px]">
                <TableHeader className="bg-muted/40">
                  <TableRow>
                    <TableHead className="pl-5 text-[11px]">Ticket</TableHead>
                    <TableHead className="text-[11px]">Customer</TableHead>
                    <TableHead className="text-[11px]">Priority</TableHead>
                    <TableHead className="text-[11px]">Status</TableHead>
                    <TableHead className="text-[11px]">Assigned Agent</TableHead>
                    <TableHead className="text-[11px]">Last Activity</TableHead>
                    <TableHead className="pr-5"><span className="sr-only">Actions</span></TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {tickets.map((ticket) => (
                    <TableRow key={ticket.ticketId} className="transition-colors hover:bg-muted/30">
                      <TableCell className="max-w-[260px] py-4 pl-5">
                        <button type="button" onClick={() => openTicket(ticket.ticketId)} className="block max-w-full text-left hover:text-primary">
                          <p className="truncate text-xs font-semibold">{ticket.subject}</p>
                          <p className="mt-1 text-[10px] text-muted-foreground">{ticket.ticketId}</p>
                        </button>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2">
                          <UserAvatar name={ticket.customer?.name ?? "Unknown Customer"} avatar={ticket.customer?.avatar} size="sm" />
                          <span className="text-xs font-medium">{ticket.customer?.name ?? "Unknown Customer"}</span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <PriorityBadge priority={ticket.priority} />
                      </TableCell>

                      <TableCell>
                        <StatusBadge status={ticket.status} />
                      </TableCell>

                      <TableCell>
                        {ticket.assignedAgent ? (
                          <div className="flex items-center gap-2">
                            <UserAvatar name={ticket.assignedAgent.name} avatar={ticket.assignedAgent.avatar} size="sm" />
                            <span className="text-xs">{ticket.assignedAgent.name}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">Unassigned</span>
                        )}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-[11px] text-muted-foreground">
                        {isReady ? formatTicketDateTime(ticket.updatedAt) : "—"}
                      </TableCell>

                      <TableCell className="pr-5">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          aria-label={`Open ticket ${ticket.ticketId}`}
                          onClick={() => openTicket(ticket.ticketId)}
                          className="h-8 w-8 text-muted-foreground"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Mobile and Tablet Layout */}
            <div className="divide-y divide-border xl:hidden">
              {tickets.map((ticket) => (
                <button
                  key={ticket.ticketId}
                  type="button"
                  onClick={() => openTicket(ticket.ticketId)}
                  className="w-full space-y-2.5 p-4 text-left transition-colors hover:bg-muted/40"
                >
                  <div className="flex items-start gap-3">
                    <UserAvatar name={ticket.customer?.name ?? "Unknown Customer"} avatar={ticket.customer?.avatar} />

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold leading-5">{ticket.subject}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {ticket.customer?.name ?? "Unknown Customer"} · {ticket.ticketId}
                      </p>
                    </div>

                    <ChevronRight className="mt-2 h-4 w-4 shrink-0 text-muted-foreground" />
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <StatusBadge status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted-foreground">
                    <span>{ticket.assignedAgent?.name ?? "Unassigned"}</span>

                    <span className="flex items-center gap-1">
                      <Clock3 className="h-3 w-3" />
                      {isReady ? formatTicketDateTime(ticket.updatedAt) : "—"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}