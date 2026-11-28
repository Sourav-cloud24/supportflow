"use client";

import { useRef, useState } from "react";
import { nanoid } from "@reduxjs/toolkit";
import { Send, LockKeyhole, MessageSquareText, X, Info } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import ComposerToolbar from "./ComposerToolbar";
import { formatFileSize, getAttachmentIcon } from "./MessageAttachments";

import { useTicketActions } from "../../hooks/useTicketActions";

import {
  MAX_MESSAGE_LENGTH,
  MAX_ATTACHMENTS,
  MAX_ATTACHMENT_SIZE,
  SUPPORTED_ATTACHMENT_TYPES,
} from "../../constants/conversation.constants";

import type { ComposerMode, MessageAttachment } from "@/types/message.type";
import { cn } from "@/lib/utils";

interface MessageComposerProps {
  ticketId: string;
  customerName: string;
  disabled?: boolean;
}

interface ComposerDraft {
  content: string;
  attachments: MessageAttachment[];
}

type ComposerDrafts = Record<ComposerMode, ComposerDraft>;

const createEmptyDraft = (): ComposerDraft => ({
  content: "",
  attachments: [],
});

function createInitialDrafts(): ComposerDrafts {
  return {
    reply: createEmptyDraft(),
    internal_note: createEmptyDraft(),
  };
}

export default function MessageComposer({ ticketId, customerName, disabled = false }: MessageComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { handleSendMessage } = useTicketActions();

  const [mode, setMode] = useState<ComposerMode>("reply");
  const [drafts, setDrafts] = useState<ComposerDrafts>(createInitialDrafts);

  const draft = drafts[mode];
  const isInternalNote = mode === "internal_note";

  const isOverLimit = draft.content.length > MAX_MESSAGE_LENGTH;
  const canSend = !disabled && !!draft.content.trim() && !isOverLimit;

  const updateContent = (content: string) => {
    setDrafts((previous) => ({
      ...previous,
      [mode]: { ...previous[mode], content },
    }));
  };

  const handleModeChange = (nextMode: ComposerMode) => {
    setMode(nextMode);
    window.requestAnimationFrame(() => textareaRef.current?.focus());
  };

  /* Insert canned responses or emojis at the current cursor position */

  const handleInsertText = (text: string) => {
    const firstName = customerName.trim().split(/\s+/)[0] || "there";
    const formattedText = text.replaceAll("{{customerName}}", firstName);

    const textarea = textareaRef.current;
    const selectionStart = textarea?.selectionStart ?? draft.content.length;
    const selectionEnd = textarea?.selectionEnd ?? draft.content.length;

    const nextContent =
      draft.content.slice(0, selectionStart) +
      formattedText +
      draft.content.slice(selectionEnd);

    if (nextContent.length > MAX_MESSAGE_LENGTH) {
      toast.error(`Messages cannot exceed ${MAX_MESSAGE_LENGTH} characters.`);
      return;
    }

    updateContent(nextContent);

    window.requestAnimationFrame(() => {
      textareaRef.current?.focus();

      const cursorPosition = selectionStart + formattedText.length;
      textareaRef.current?.setSelectionRange(cursorPosition, cursorPosition);
    });
  };

  /* Validate and add attachment metadata */

  const handleAddAttachments = (files: File[]) => {
    const availableSlots = MAX_ATTACHMENTS - draft.attachments.length;
    const validAttachments: MessageAttachment[] = [];

    if (availableSlots <= 0) {
      toast.error(`You can add a maximum of ${MAX_ATTACHMENTS} attachments.`);
      return;
    }

    for (const file of files) {
      if (validAttachments.length >= availableSlots) {
        toast.warning(`Only ${MAX_ATTACHMENTS} attachments are allowed per message.`);
        break;
      }

      if (!SUPPORTED_ATTACHMENT_TYPES.includes(file.type)) {
        toast.error(`${file.name}: Unsupported file type.`);
        continue;
      }

      if (file.size > MAX_ATTACHMENT_SIZE) {
        toast.error(`${file.name}: File size exceeds 10 MB.`);
        continue;
      }

      const isDuplicate = [...draft.attachments, ...validAttachments].some(
        (attachment) => attachment.fileName === file.name && attachment.fileSize === file.size
      );

      if (isDuplicate) {
        toast.info(`${file.name} is already attached.`);
        continue;
      }

      validAttachments.push({
        attachmentId: `ATT-${nanoid()}`,
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
        url: null,
      });
    }

    if (validAttachments.length === 0) return;

    setDrafts((previous) => ({
      ...previous,
      [mode]: {
        ...previous[mode],
        attachments: [...previous[mode].attachments, ...validAttachments],
      },
    }));
  };

  const handleRemoveAttachment = (attachmentId: string) => {
    setDrafts((previous) => ({
      ...previous,
      [mode]: {
        ...previous[mode],
        attachments: previous[mode].attachments.filter(
          (attachment) => attachment.attachmentId !== attachmentId
        ),
      },
    }));
  };

  /* Submit message */

  const handleSubmit = () => {
    if (disabled) return;

    if (!draft.content.trim()) {
      toast.error("Please enter a message.");
      return;
    }

    if (isOverLimit) {
      toast.error(`Messages cannot exceed ${MAX_MESSAGE_LENGTH} characters.`);
      return;
    }

    const success = handleSendMessage(
      ticketId,
      draft.content,
      mode,
      draft.attachments
    );

    if (success) {
      setDrafts((previous) => ({
        ...previous,
        [mode]: createEmptyDraft(),
      }));

      window.requestAnimationFrame(() => textareaRef.current?.focus());
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.nativeEvent.isComposing) return;

    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="shrink-0 border-t border-border bg-card px-3 py-3 sm:px-5">
      <div className="mx-auto max-w-4xl space-y-3">

        {/* Composer Mode */}
        <div className="flex items-center gap-1 border-b border-border">
          <button
            type="button"
            aria-pressed={mode === "reply"}
            disabled={disabled}
            onClick={() => handleModeChange("reply")}
            className={cn(
              "flex items-center gap-1.5 border-b-2 px-2.5 pb-2.5 text-xs font-medium transition-colors",
              mode === "reply"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            Reply to Customer

            {drafts.reply.content.trim() && mode !== "reply" && (
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            )}
          </button>

          <button
            type="button"
            aria-pressed={mode === "internal_note"}
            disabled={disabled}
            onClick={() => handleModeChange("internal_note")}
            className={cn(
              "flex items-center gap-1.5 border-b-2 px-2.5 pb-2.5 text-xs font-medium transition-colors",
              isInternalNote
                ? "border-amber-500 text-amber-700 dark:text-amber-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            <LockKeyhole className="h-3.5 w-3.5" />
            Internal Note

            {drafts.internal_note.content.trim() && !isInternalNote && (
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            )}
          </button>
        </div>

        {/* Composer Container */}
        <div className={cn(
          "overflow-hidden rounded-xl border transition-colors focus-within:ring-2 focus-within:ring-primary/10",
          isInternalNote
            ? "border-amber-200 bg-amber-50/50 dark:border-amber-500/20 dark:bg-amber-500/5"
            : "border-border bg-background/30"
        )}>
          {isInternalNote && (
            <div className="flex items-center gap-2 border-b border-amber-200/70 px-3 py-2 dark:border-amber-500/10">
              <LockKeyhole className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />

              <p className="text-[10px] font-medium text-amber-800 dark:text-amber-300">
                Internal notes are intended for the support team only.
              </p>
            </div>
          )}

          {/* Text Input */}
          <Textarea
            ref={textareaRef}
            value={draft.content}
            disabled={disabled}
            aria-label={isInternalNote ? "Write an internal note" : "Write a customer reply"}
            aria-invalid={isOverLimit}
            onChange={(event) => updateContent(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              disabled
                ? "Reopen this ticket to continue..."
                : isInternalNote
                  ? "Write a private note for the support team..."
                  : `Write your reply to ${customerName.split(" ")[0] || "the customer"}...`
            }
            rows={3}
            className="min-h-[90px] max-h-[200px] resize-y border-0 bg-transparent! px-3 py-3 text-sm leading-6 shadow-none focus-visible:ring-0"
          />

          {/* Selected Attachments */}
          {draft.attachments.length > 0 && (
            <div className="flex max-h-[110px] flex-wrap gap-2 overflow-y-auto px-3 pb-3">
              {draft.attachments.map((attachment) => {
                const Icon = getAttachmentIcon(attachment.fileType);

                return (
                  <div key={attachment.attachmentId} className="flex max-w-[220px] min-w-0 items-center gap-2 rounded-lg border border-border bg-card p-2">
                    <Icon className="h-4 w-4 shrink-0 text-primary" />

                    <div className="min-w-0 flex-1">
                      <p title={attachment.fileName} className="truncate text-[11px] font-medium">
                        {attachment.fileName}
                      </p>

                      <p className="text-[10px] text-muted-foreground">
                        {formatFileSize(attachment.fileSize)}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={disabled}
                      aria-label={`Remove attachment ${attachment.fileName}`}
                      onClick={() => handleRemoveAttachment(attachment.attachmentId)}
                      className="rounded-sm p-1 text-muted-foreground hover:bg-muted hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Toolbar and Submit */}
          <div className="flex items-center justify-between gap-2 border-t border-border/70 px-2 py-2">
            <ComposerToolbar
              key={mode}
              mode={mode}
              disabled={disabled}
              attachmentCount={draft.attachments.length}
              onAddAttachments={handleAddAttachments}
              onInsertText={handleInsertText}
            />

            <Button
              type="button"
              size="sm"
              disabled={!canSend}
              onClick={handleSubmit}
              className={cn(
                "h-8 shrink-0 gap-1.5 px-3 text-xs shadow-none",
                isInternalNote && "bg-amber-600 text-white hover:bg-amber-700"
              )}
            >
              {isInternalNote ? <LockKeyhole className="h-3.5 w-3.5" /> : <Send className="h-3.5 w-3.5" />}
              {isInternalNote ? "Add Note" : "Send Reply"}
            </Button>
          </div>
        </div>

        {/* Composer Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="hidden items-center gap-1.5 text-[10px] text-muted-foreground sm:flex">
            <Info className="h-3 w-3" />
            Ctrl / Cmd + Enter to {isInternalNote ? "add note" : "send"}
          </div>

          <p className={cn(
            "ml-auto text-[10px] tabular-nums",
            isOverLimit ? "font-medium text-destructive" : "text-muted-foreground"
          )}>
            {draft.content.length.toLocaleString()} / {MAX_MESSAGE_LENGTH.toLocaleString()}
          </p>
        </div>

        {draft.attachments.length > 0 && (
          <p className="text-[10px] text-muted-foreground">
            Demo attachments store file details only. Files are not uploaded.
          </p>
        )}

        {isOverLimit && (
          <p role="alert" className="text-xs text-destructive">
            Your message exceeds the maximum allowed length.
          </p>
        )}
      </div>
    </div>
  );
}