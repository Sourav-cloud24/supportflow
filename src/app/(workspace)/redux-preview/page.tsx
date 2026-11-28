
"use client";

import { useEffect, useState } from "react";
import { Activity, CheckCircle2, Clock3, Flag, Inbox, RotateCcw, Send, Timer, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

import StatusBadge from "@/components/common/StatusBadge";
import PriorityBadge from "@/components/common/PriorityBadge";
import UserAvatar from "@/components/common/UserAvatar";
import EmptyState from "@/components/common/EmptyState";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { resetSupportData } from "@/store/slices/supportSlice";
import { resetUiState, setSearchQuery } from "@/store/slices/uiSlice";

import {
  selectAgents,
  selectFilteredTickets,
  selectSelectedTicket,
  selectSelectedTicketCustomer,
  selectTicketFilters,
} from "@/store/selectors/ticketSelectors";

import { selectConversationEntries, selectTicketActivities } from "@/store/selectors/conversationSelectors";
import { selectCustomerProfile } from "@/store/selectors/customerSelectors";
import { getLocalDateKey, selectDashboardStatistics } from "@/store/selectors/dashboardSelectors";

import { useTicketActions } from "@/features/tickets/hooks/useTicketActions";
import { TICKET_STATUS_OPTIONS, TICKET_PRIORITY_OPTIONS } from "@/constants/ticket.constants";

import type { TicketStatus, TicketPriority } from "@/types/ticket.type";
import type { ComposerMode } from "@/types/message.type";

/* ========================== REDUX PREVIEW ========================== */

export default function ReduxPreviewPage() {
  const dispatch = useAppDispatch();

  const tickets = useAppSelector(selectFilteredTickets);
  const agents = useAppSelector(selectAgents);
  const filters = useAppSelector(selectTicketFilters);

  const selectedTicket = useAppSelector(selectSelectedTicket);
  const customer = useAppSelector(selectSelectedTicketCustomer);
  const customerProfile = useAppSelector(selectCustomerProfile);

  const conversation = useAppSelector(selectConversationEntries);
  const activities = useAppSelector(selectTicketActivities);

  const [dateKey, setDateKey] = useState("");

  const statistics = useAppSelector((state) => selectDashboardStatistics(state, dateKey));

  const {
    handleSelectTicket,
    handleStatusChange,
    handlePriorityChange,
    handleAssignment,
    handleSendMessage,
    handleResolveTicket,
    handleCloseTicket,
    handleReopenTicket,
  } = useTicketActions();

  useEffect(() => {
    const updateDate = () => setDateKey(getLocalDateKey(new Date()));

    updateDate();

    const interval = window.setInterval(updateDate, 30000);

    return () => window.clearInterval(interval);
  }, []);

  const resetDemo = () => {
    dispatch(resetSupportData());
    dispatch(resetUiState());
  };

  const metrics = [
    { label: "Open Tickets", value: statistics.openTickets, icon: Inbox },
    { label: "High Priority", value: statistics.highPriorityTickets, icon: Flag },
    { label: "Waiting", value: statistics.waitingForCustomer, icon: Clock3 },
    { label: "Resolved Today", value: dateKey ? statistics.resolvedToday : "—", icon: CheckCircle2 },
    { label: "Average Response", value: statistics.averageResponseTime === null ? "—" : `${statistics.averageResponseTime}m`, icon: Timer },
  ];

  return (
    <div className="page-container space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-primary">DEVELOPMENT PREVIEW</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Redux State Testing</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Verify ticket operations and shared state before developing the final workspace.
          </p>
        </div>

        <Button variant="outline" onClick={resetDemo} className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset Demo Data
        </Button>
      </div>

      {/* Dashboard Statistics */}
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="gap-0 py-0 shadow-none">
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-muted-foreground">{label}</p>
                <Icon className="h-4 w-4 text-primary" />
              </div>

              <p className="mt-3 text-2xl font-semibold tabular-nums">{value}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Ticket Operations */}
      <section className="grid items-start gap-4 xl:grid-cols-[300px_minmax(0,1fr)_280px]">

        {/* Ticket List */}
        <Card className="gap-0 py-0 shadow-none">
          <CardContent className="p-4">
            <h2 className="text-sm font-semibold">Ticket Inbox</h2>
            <p className="mt-1 text-xs text-muted-foreground">{tickets.length} matching tickets</p>

            <Input
              value={filters.searchQuery}
              onChange={(event) => dispatch(setSearchQuery(event.target.value))}
              placeholder="Search tickets..."
              aria-label="Search tickets"
              className="mt-3"
            />

            <div className="mt-4 max-h-[620px] space-y-2 overflow-y-auto">
              {tickets.map((ticket) => (
                <button
                  key={ticket.ticketId}
                  type="button"
                  onClick={() => handleSelectTicket(ticket.ticketId)}
                  className={`w-full space-y-2 rounded-xl border p-3 text-left transition ${
                    selectedTicket?.ticketId === ticket.ticketId
                      ? "border-primary/40 bg-primary/5"
                      : "border-border bg-card hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <UserAvatar name={ticket.customer?.name ?? "Unknown Customer"} size="sm" />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">{ticket.customer?.name}</p>
                      <p className="text-[10px] text-muted-foreground">{ticket.ticketId}</p>
                    </div>

                    {ticket.isUnread && (
                      <span title="Unread ticket" className="h-2 w-2 rounded-full bg-primary" />
                    )}
                  </div>

                  <p className="line-clamp-2 text-xs font-medium">{ticket.subject}</p>

                  <div className="flex flex-wrap gap-1">
                    <StatusBadge status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                  </div>
                </button>
              ))}

              {tickets.length === 0 && (
                <EmptyState icon={Inbox} title="No tickets found" description="Try another search query." />
              )}
            </div>
          </CardContent>
        </Card>

        {/* Ticket Details */}
        <Card className="gap-0 py-0 shadow-none">
          <CardContent className="space-y-5 p-5">
            {selectedTicket ? (
              <>
                <div>
                  <p className="text-xs text-muted-foreground">{selectedTicket.ticketId}</p>
                  <h2 className="mt-1 text-lg font-semibold">{selectedTicket.subject}</h2>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <StatusBadge status={selectedTicket.status} />
                    <PriorityBadge priority={selectedTicket.priority} />
                  </div>
                </div>

                {/* Ticket Status and Priority */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium">Ticket Status</p>

                    <Select
                      value={selectedTicket.status}
                      onValueChange={(value) => handleStatusChange(selectedTicket.ticketId, value as TicketStatus)}
                    >
                      <SelectTrigger aria-label="Ticket status" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {TICKET_STATUS_OPTIONS.map(({ value, label }) => (
                          <SelectItem key={value} value={value}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-medium">Ticket Priority</p>

                    <Select
                      value={selectedTicket.priority}
                      onValueChange={(value) => handlePriorityChange(selectedTicket.ticketId, value as TicketPriority)}
                    >
                      <SelectTrigger aria-label="Ticket priority" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {TICKET_PRIORITY_OPTIONS.map(({ value, label }) => (
                          <SelectItem key={value} value={value}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Agent Assignment */}
                <div className="space-y-1.5">
                  <p className="text-xs font-medium">Assigned Agent</p>

                  <Select
                    value={selectedTicket.assignedAgentId ?? "unassigned"}
                    onValueChange={(value) => handleAssignment(selectedTicket.ticketId, value === "unassigned" ? null : value)}
                  >
                    <SelectTrigger aria-label="Assigned agent" className="w-full">
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="unassigned">Unassigned</SelectItem>

                      {agents.map((agent) => (
                        <SelectItem key={agent.agentId} value={agent.agentId}>
                          {agent.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Lifecycle Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    disabled={["resolved", "closed"].includes(selectedTicket.status)}
                    onClick={() => handleResolveTicket(selectedTicket.ticketId)}
                  >
                    Resolve Ticket
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    disabled={selectedTicket.status === "closed"}
                    onClick={() => handleCloseTicket(selectedTicket.ticketId)}
                  >
                    Close Ticket
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    disabled={!["resolved", "closed"].includes(selectedTicket.status)}
                    onClick={() => handleReopenTicket(selectedTicket.ticketId)}
                  >
                    Reopen Ticket
                  </Button>
                </div>

                {/* Conversation */}
                <div className="border-t pt-4">
                  <h3 className="mb-3 text-sm font-semibold">Conversation</h3>

                  <div className="max-h-[360px] space-y-3 overflow-y-auto">
                    {conversation.map((entry) => {
                      if (entry.type === "activity") {
                        return (
                          <p key={`activity-${entry.id}`} className="text-center text-[10px] text-muted-foreground">
                            {entry.data.description}
                          </p>
                        );
                      }

                      const message = entry.data;
                      const isNote = message.messageType === "internal_note";
                      const isAgent = message.messageType === "agent";

                      return (
                        <div key={`message-${entry.id}`} className={`rounded-xl p-3 text-xs leading-5 ${
                          isNote
                            ? "border border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200"
                            : isAgent
                              ? "ml-8 bg-primary/10 text-foreground"
                              : "mr-8 bg-muted text-foreground"
                        }`}>
                          <p className="mb-1 text-[10px] font-semibold capitalize">
                            {message.messageType.replaceAll("_", " ")}
                          </p>

                          <p className="whitespace-pre-wrap break-words">{message.content}</p>
                          <p className="mt-1 text-[10px] opacity-60">
                            {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Reply / Note Composer */}
                <PreviewComposer
                  key={selectedTicket.ticketId}
                  disabled={selectedTicket.status === "closed"}
                  onSubmit={(content, mode) => handleSendMessage(selectedTicket.ticketId, content, mode)}
                />
              </>
            ) : (
              <EmptyState icon={Inbox} title="Select a ticket" description="Choose a ticket to test Redux business operations." />
            )}
          </CardContent>
        </Card>

        {/* Customer Profile and Activity */}
        <div className="space-y-4">
          <Card className="gap-0 py-0 shadow-none">
            <CardContent className="p-4">
              <h2 className="text-sm font-semibold">Customer Profile</h2>

              {customer ? (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <UserAvatar name={customer.name} avatar={customer.avatar} size="lg" />

                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{customer.name}</p>
                      <p className="text-xs text-muted-foreground">{customer.company}</p>
                    </div>
                  </div>

                  <p className="break-all text-xs text-muted-foreground">{customer.email}</p>
                  <p className="text-xs text-muted-foreground">{customer.phone}</p>

                  <div className="grid grid-cols-2 gap-2 border-t pt-3">
                    <div className="rounded-lg bg-muted p-3">
                      <p className="text-[10px] text-muted-foreground">Total Tickets</p>
                      <p className="mt-1 text-xl font-semibold">{customerProfile.statistics.totalTickets}</p>
                    </div>

                    <div className="rounded-lg bg-primary/10 p-3">
                      <p className="text-[10px] text-muted-foreground">Open Tickets</p>
                      <p className="mt-1 text-xl font-semibold text-primary">{customerProfile.statistics.openTickets}</p>
                    </div>
                  </div>

                  <h3 className="border-t pt-3 text-xs font-semibold">Previous Tickets</h3>

                  {customerProfile.previousTickets.map((ticket) => (
                    <button
                      key={ticket.ticketId}
                      type="button"
                      onClick={() => handleSelectTicket(ticket.ticketId)}
                      className="w-full rounded-lg border p-2 text-left hover:bg-muted"
                    >
                      <p className="truncate text-xs font-medium">{ticket.subject}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        <span className="text-[10px] text-muted-foreground">{ticket.ticketId}</span>
                        <StatusBadge status={ticket.status} />
                      </div>
                    </button>
                  ))}

                  {customerProfile.previousTickets.length === 0 && (
                    <p className="text-xs text-muted-foreground">No previous tickets.</p>
                  )}
                </div>
              ) : (
                <EmptyState icon={UserRound} title="No customer selected" description="Select a ticket to view its customer." />
              )}
            </CardContent>
          </Card>

          <Card className="gap-0 py-0 shadow-none">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                <h2 className="text-sm font-semibold">Activity Timeline</h2>
              </div>

              <div className="mt-4 max-h-[400px] space-y-3 overflow-y-auto">
                {activities.map((activity) => (
                  <div key={activity.activityId} className="border-l-2 border-primary/20 pl-3">
                    <p className="text-xs font-medium leading-5">{activity.description}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {new Date(activity.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}

                {activities.length === 0 && (
                  <p className="text-xs text-muted-foreground">No activity available.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

      </section>
    </div>
  );
}

/* ========================== PREVIEW COMPOSER ========================== */

interface PreviewComposerProps {
  disabled: boolean;
  onSubmit: (content: string, mode: ComposerMode) => boolean;
}

function PreviewComposer({ disabled, onSubmit }: PreviewComposerProps) {
  const [content, setContent] = useState("");
  const [mode, setMode] = useState<ComposerMode>("reply");

  const handleSubmit = () => {
    if (disabled || !content.trim()) return;

    if (onSubmit(content, mode)) {
      setContent("");
    }
  };

  return (
    <div className="space-y-3 border-t pt-4">
      <div className="flex gap-2">
        <Button size="sm" variant={mode === "reply" ? "default" : "outline"} onClick={() => setMode("reply")}>
          Reply
        </Button>

        <Button size="sm" variant={mode === "internal_note" ? "default" : "outline"} onClick={() => setMode("internal_note")}>
          Internal Note
        </Button>
      </div>

      <Textarea
        value={content}
        disabled={disabled}
        onChange={(event) => setContent(event.target.value)}
        aria-label={mode === "reply" ? "Customer reply" : "Internal note"}
        placeholder={disabled ? "Reopen this ticket to add messages." : mode === "reply" ? "Write your reply..." : "Write an internal note..."}
        rows={3}
      />

      <Button onClick={handleSubmit} disabled={disabled || !content.trim()} className="gap-2">
        <Send className="h-3.5 w-3.5" />
        {mode === "reply" ? "Send Reply" : "Add Note"}
      </Button>
    </div>
  );
}
