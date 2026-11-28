"use client";

import { memo } from "react";
import { LockKeyhole } from "lucide-react";

import UserAvatar from "@/components/common/UserAvatar";
import MessageAttachments from "./MessageAttachments";

import { useAppSelector } from "@/store/hooks";
import {
  selectAgentMap,
  selectCurrentAgentId,
} from "@/store/selectors/ticketSelectors";

import type { Message } from "@/types/message.type";
import {
  formatMessageTime,
  formatTicketDateTime,
} from "../../utils/ticket.utils";

interface InternalNoteProps {
  message: Message;
}

function InternalNote({ message }: InternalNoteProps) {
  const agents = useAppSelector(selectAgentMap);
  const currentAgentId = useAppSelector(selectCurrentAgentId);

  const sender = agents[message.senderId];
  const senderName = sender?.name ?? "Unknown Agent";

  return (
    <article
      aria-label={`Internal note by ${senderName}`}
      className="rounded-xl border border-amber-200 bg-amber-50/90 dark:border-amber-500/20 dark:bg-amber-500/5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-amber-200/60 px-3.5 py-2.5 dark:border-amber-500/10">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-100 dark:bg-amber-500/15">
            <LockKeyhole className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
          </div>

          <span className="text-xs font-semibold text-amber-800 dark:text-amber-300">
            Internal Note
          </span>
        </div>

        <time
          dateTime={message.createdAt}
          title={formatTicketDateTime(message.createdAt)}
          className="shrink-0 text-[10px] text-amber-700/80 dark:text-amber-400/80"
        >
          {formatMessageTime(message.createdAt)}
        </time>
      </div>

      <div className="space-y-3 px-3.5 py-3">
        <p className="whitespace-pre-wrap text-[13px] leading-6 text-amber-950 dark:text-amber-100 [overflow-wrap:anywhere]">
          {message.content}
        </p>

        <MessageAttachments attachments={message.attachments} />

        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-amber-800/80 dark:text-amber-300/80">
          <UserAvatar
            name={senderName}
            avatar={sender?.avatar}
            size="sm"
            className="[&_[data-slot=avatar]]:size-5"
          />

          <span className="font-medium">
            {senderName}
            {message.senderId === currentAgentId ? " (You)" : ""}
          </span>

          <span>·</span>
          <span>Support team only</span>
        </div>
      </div>
    </article>
  );
}

export default memo(InternalNote);
