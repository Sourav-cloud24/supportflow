
"use client";

import { useRef, useState } from "react";
import { Paperclip, Smile, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

import {
  COMPOSER_EMOJIS,
  CANNED_RESPONSES,
  SUPPORTED_ATTACHMENT_ACCEPT,
  MAX_ATTACHMENTS,
} from "../../constants/conversation.constants";

import type { ComposerMode } from "@/types/message.type";

interface ComposerToolbarProps {
  mode: ComposerMode;
  disabled?: boolean;
  attachmentCount: number;
  onAddAttachments: (files: File[]) => void;
  onInsertText: (text: string) => void;
}

export default function ComposerToolbar({
  mode, disabled = false, attachmentCount, onAddAttachments, onInsertText,
}: ComposerToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [emojiOpen, setEmojiOpen] = useState(false);
  const [responsesOpen, setResponsesOpen] = useState(false);

  const handleFilesSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length > 0) {
      onAddAttachments(files);
    }

    event.target.value = "";
  };

  const handleInsertEmoji = (emoji: string) => {
    onInsertText(emoji);
    setEmojiOpen(false);
  };

  const handleInsertResponse = (response: string) => {
    onInsertText(response);
    setResponsesOpen(false);
  };

  return (
    <TooltipProvider>
      <div className="flex min-w-0 items-center gap-0.5">
        <input
          ref={fileInputRef}
          type="file"
          accept={SUPPORTED_ATTACHMENT_ACCEPT}
          multiple
          disabled={disabled}
          onChange={handleFilesSelected}
          className="hidden"
          aria-label="Select message attachments"
        />

        {/* Attachments */}
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={disabled || attachmentCount >= MAX_ATTACHMENTS}
                aria-label="Add attachments"
                onClick={() => fileInputRef.current?.click()}
                className="h-8 w-8 text-muted-foreground"
              >
                <Paperclip className="h-4 w-4" />
              </Button>
            }
          />

          <TooltipContent>Attach files</TooltipContent>
        </Tooltip>

        {/* Emoji Picker */}
        <Popover open={emojiOpen} onOpenChange={setEmojiOpen}>
          <PopoverTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={disabled}
                aria-label="Insert emoji"
                title="Insert emoji"
                className="h-8 w-8 text-muted-foreground"
              >
                <Smile className="h-4 w-4" />
              </Button>
            }
          />

          <PopoverContent align="start" side="top" className="w-56 p-3">
            <p className="mb-2 text-xs font-semibold">Insert Emoji</p>

            <div className="grid grid-cols-4 gap-1">
              {COMPOSER_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  aria-label={`Insert ${emoji}`}
                  onClick={() => handleInsertEmoji(emoji)}
                  className="flex h-10 items-center justify-center rounded-md text-xl transition-colors hover:bg-muted"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Canned Responses */}
        {mode === "reply" && (
          <Popover open={responsesOpen} onOpenChange={setResponsesOpen}>
            <PopoverTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={disabled}
                  aria-label="Insert canned response"
                  title="Canned responses"
                  className="h-8 w-8 text-muted-foreground"
                >
                  <FileText className="h-4 w-4" />
                </Button>
              }
            />

            <PopoverContent align="start" side="top" className="w-[300px] max-w-[calc(100vw-2rem)] p-2">
              <div className="border-b border-border px-2 pb-3 pt-1">
                <p className="text-sm font-semibold">Canned Responses</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Insert a predefined customer reply.
                </p>
              </div>

              <div className="mt-2 max-h-[280px] space-y-1 overflow-y-auto">
                {CANNED_RESPONSES.map((response) => (
                  <button
                    key={response.id}
                    type="button"
                    onClick={() => handleInsertResponse(response.content)}
                    className="w-full rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-muted"
                  >
                    <p className="text-xs font-semibold">{response.title}</p>

                    <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                      {response.description}
                    </p>
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        )}

        {attachmentCount > 0 && (
          <span className="ml-1 text-[10px] text-muted-foreground">
            {attachmentCount}/{MAX_ATTACHMENTS}
          </span>
        )}
      </div>
    </TooltipProvider>
  );
}
