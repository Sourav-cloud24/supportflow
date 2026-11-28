
"use client";

import { Inbox, Mail, UserRound } from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectInboxCounts, selectTicketFilters } from "@/store/selectors/ticketSelectors";
import { setFilters } from "@/store/slices/uiSlice";
import { ALL_AGENTS_FILTER, UNASSIGNED_AGENT_FILTER } from "@/constants/ticket.constants";
import { cn } from "@/lib/utils";

type QuickFilter = "all" | "unread" | "unassigned";

export default function TicketInboxHeader() {
  const dispatch = useAppDispatch();
  const counts = useAppSelector(selectInboxCounts);
  const filters = useAppSelector(selectTicketFilters);

  const activeFilter: QuickFilter | null =
    filters.unreadOnly && filters.assignedAgentId === ALL_AGENTS_FILTER ? "unread" :
    !filters.unreadOnly && filters.assignedAgentId === UNASSIGNED_AGENT_FILTER ? "unassigned" :
    !filters.unreadOnly && filters.assignedAgentId === ALL_AGENTS_FILTER ? "all" :
    null;

  const quickFilters = [
    { value: "all" as const, label: "All", count: counts.all, icon: Inbox },
    { value: "unread" as const, label: "Unread", count: counts.unread, icon: Mail },
    { value: "unassigned" as const, label: "Unassigned", count: counts.unassigned, icon: UserRound },
  ];

  const handleQuickFilter = (value: QuickFilter) => {
    dispatch(setFilters({
      unreadOnly: value === "unread",
      assignedAgentId: value === "unassigned" ? UNASSIGNED_AGENT_FILTER : ALL_AGENTS_FILTER,
    }));
  };

  return (
    <div className="shrink-0 space-y-4 border-b border-border px-4 pb-3 pt-5">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold tracking-tight">Inbox</h1>
          <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
            {counts.all}
          </span>
        </div>

        <p className="mt-1 text-xs text-muted-foreground">
          Manage your support conversations.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-1 rounded-lg bg-muted/70 p-1">
        {quickFilters.map(({ value, label, count, icon: Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={activeFilter === value}
            onClick={() => handleQuickFilter(value)}
            className={cn(
              "flex min-w-0 flex-col items-center justify-center gap-1 rounded-md px-1 py-2 text-[11px] font-medium transition-colors",
              activeFilter === value
                ? "bg-card text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <div className="flex items-center gap-1">
              <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
              <span>{count}</span>
            </div>

            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
