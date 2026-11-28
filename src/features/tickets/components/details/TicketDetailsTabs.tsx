"use client";

import { MessagesSquare, Activity } from "lucide-react";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";

import { useAppSelector } from "@/store/hooks";
import { selectConversationCounts } from "@/store/selectors/conversationSelectors";

export default function TicketDetailsTabs() {
  const counts = useAppSelector(selectConversationCounts);

  return (
    <div className="shrink-0 border-b border-border bg-card px-3 sm:px-5">
      <TabsList aria-label="Ticket details views" className="flex h-auto w-full justify-start gap-4 rounded-none bg-transparent p-0">
        <TabsTrigger
          value="conversation"
          className="relative h-11 flex-none gap-1.5 rounded-none border-0 border-b-2 border-transparent bg-transparent px-1 text-xs text-muted-foreground shadow-none! data-[state=active]:border-b-primary data-[state=active]:bg-transparent data-[state=active]:text-primary dark:data-[state=active]:bg-transparent"
        >
          <MessagesSquare className="h-4 w-4 shrink-0" strokeWidth={1.8} />

          <span>Conversation</span>

          <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            {counts.totalMessages}
          </span>
        </TabsTrigger>

        <TabsTrigger
          value="activity"
          className="relative h-11 flex-none gap-1.5 rounded-none border-0 border-b-2 border-transparent bg-transparent px-1 text-xs text-muted-foreground shadow-none! data-[state=active]:border-b-primary data-[state=active]:bg-transparent data-[state=active]:text-primary dark:data-[state=active]:bg-transparent"
        >
          <Activity className="h-4 w-4 shrink-0" strokeWidth={1.8} />

          <span>Activity Timeline</span>

          <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            {counts.totalActivities}
          </span>
        </TabsTrigger>
      </TabsList>
    </div>
  );
}