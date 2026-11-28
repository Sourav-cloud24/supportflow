"use client";

import { memo } from "react";
import { Check } from "lucide-react";

import UserAvatar from "@/components/common/UserAvatar";
import MessageAttachments from "./MessageAttachments";

import { useAppSelector } from "@/store/hooks";
import { selectCustomerMap, selectAgentMap, selectCurrentAgentId } from "@/store/selectors/ticketSelectors";

import type { Message } from "@/types/message.type";
import { formatMessageTime, formatTicketDateTime } from "../../utils/ticket.utils";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: Message;
}

function MessageBubble({ message }: MessageBubbleProps) {
  const customers = useAppSelector(selectCustomerMap);
  const agents = useAppSelector(selectAgentMap);
  const currentAgentId = useAppSelector(selectCurrentAgentId);

  const isCustomer = message.messageType === "customer";
  const isCurrentAgent = !isCustomer && message.senderId === currentAgentId;

  const sender = isCustomer
    ? customers[message.senderId]
    : agents[message.senderId];

  const senderName = sender?.name ?? (isCustomer ? "Unknown Customer" : "Unknown Agent");

  return (
    <article
      aria-label={`${isCustomer ? "Customer message" : "Agent reply"} from ${senderName}`}
      className={cn("flex items-start gap-2.5 sm:gap-3", !isCustomer && "flex-row-reverse")}
    >
      <UserAvatar name={senderName} avatar={sender?.avatar} size="md" />

      <div className={cn("min-w-0 max-w-[85%] space-y-1.5 sm:max-w-[82%]", !isCustomer && "flex flex-col items-end")}>
        <div className={cn("flex flex-wrap items-center gap-1.5", !isCustomer && "justify-end")}>
          <span className="text-xs font-semibold text-foreground">
            {senderName}
          </span>

          {isCurrentAgent && (
            <span className="text-[10px] font-medium text-muted-foreground">(You)</span>
          )}

          {!isCustomer && !isCurrentAgent && (
            <span className="text-[10px] text-muted-foreground">Support Agent</span>
          )}
        </div>

        <div className={cn(
          "min-w-0 max-w-full rounded-2xl px-3.5 py-3 text-[13px] leading-6",
          isCustomer
            ? "rounded-tl-sm border border-border bg-card text-card-foreground shadow-sm"
            : "rounded-tr-sm border border-primary/10 bg-primary/10 text-foreground"
        )}>
          <p className="whitespace-pre-wrap wrap-break-word [overflow-wrap:anywhere]">
            {message.content}
          </p>

          <MessageAttachments attachments={message.attachments} />
        </div>

        <div className={cn("flex items-center gap-1.5 px-0.5", !isCustomer && "justify-end")}>
          <time
            dateTime={message.createdAt}
            title={formatTicketDateTime(message.createdAt)}
            className="text-[10px] text-muted-foreground"
          >
            {formatMessageTime(message.createdAt)}
          </time>

          {!isCustomer && (
            <span title="Reply recorded locally">
              <Check className="h-3 w-3 text-primary" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default memo(MessageBubble);