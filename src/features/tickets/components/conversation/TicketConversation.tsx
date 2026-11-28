"use client";

import { Fragment } from "react";
import { ArrowDown, MessagesSquare } from "lucide-react";

import { Button } from "@/components/ui/button";
import EmptyState from "@/components/common/EmptyState";

import { useAppSelector } from "@/store/hooks";
import { selectConversationEntries } from "@/store/selectors/conversationSelectors";
import { getLocalDateKey } from "@/store/selectors/dashboardSelectors";

import ConversationDateSeparator from "./ConversationDateSeparator";
import MessageBubble from "./MessageBubble";
import InternalNote from "./InternalNote";
import SystemEvent from "./SystemEvent";

import { useConversationScroll } from "../../hooks/useConversationScroll";

interface TicketConversationProps {
  ticketId: string;
  isActive?: boolean;
}

export default function TicketConversation({
  ticketId, isActive = true,
}: TicketConversationProps) {
  const entries = useAppSelector(selectConversationEntries);
  const latestEntry = entries.at(-1);

const {
  containerRef,
  showScrollButton,
  handleScroll,
  scrollToBottom,
} = useConversationScroll({
  ticketId,
  latestEntryId: latestEntry?.id ?? null,
  isActive,
});

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        role="region"
        aria-label="Conversation history"
        tabIndex={0}
        className="h-full overflow-y-auto overscroll-contain bg-background px-3 py-4 sm:px-5"
      >
        {entries.length > 0 ? (
          <div className="mx-auto max-w-4xl space-y-4 pb-2">
            {entries.map((entry, index) => {
              const previousEntry = index > 0 ? entries[index - 1] : null;

              const showDateSeparator =
                !previousEntry ||
                getLocalDateKey(previousEntry.createdAt) !== getLocalDateKey(entry.createdAt);

              return (
                <Fragment key={`${entry.type}-${entry.id}`}>
                  {showDateSeparator && (
                    <ConversationDateSeparator date={entry.createdAt} />
                  )}

                  {entry.type === "activity" ? (
                    <SystemEvent activity={entry.data} />
                  ) : entry.data.messageType === "internal_note" ? (
                    <InternalNote message={entry.data} />
                  ) : (
                    <MessageBubble message={entry.data} />
                  )}
                </Fragment>
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-full items-center justify-center">
            <EmptyState
              icon={MessagesSquare}
              title="No conversation yet"
              description="Send the first reply to start communicating with this customer."
            />
          </div>
        )}
      </div>

      {showScrollButton && (
        <Button
          type="button"
          size="icon"
          variant="outline"
          aria-label="Scroll to latest message"
          title="Scroll to latest message"
          onClick={() => scrollToBottom()}
          className="absolute bottom-4 right-4 h-9 w-9 rounded-full bg-card shadow-md"
        >
          <ArrowDown className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}