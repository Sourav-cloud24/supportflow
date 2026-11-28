"use client";

import { FileText, FileImage, File, Download } from "lucide-react";
import type { MessageAttachment } from "@/types/message.type";
import { cn } from "@/lib/utils";

interface MessageAttachmentsProps {
  attachments: MessageAttachment[];
  className?: string;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getAttachmentIcon(fileType: string) {
  if (fileType.startsWith("image/")) return FileImage;
  if (fileType.includes("pdf") || fileType.includes("document") || fileType.includes("word") || fileType.startsWith("text/")) return FileText;

  return File;
}

function getSafeAttachmentUrl(url: string | null): string | null {
  if (!url) return null;

  if (url.startsWith("/") && !url.startsWith("//") && !url.includes("\\")) return url;

  try {
    const parsed = new URL(url);

    return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : null;
  } catch {
    return null;
  }
}

export default function MessageAttachments({ attachments, className }: MessageAttachmentsProps) {
  if (!attachments.length) return null;

  return (
    <div className={cn("mt-3 space-y-2", className)}>
      {attachments.map((attachment) => {
        const Icon = getAttachmentIcon(attachment.fileType);
        const safeUrl = getSafeAttachmentUrl(attachment.url);

        return (
          <div key={attachment.attachmentId} className="flex min-w-0 items-center gap-2.5 rounded-lg border border-border/80 bg-card/70 p-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10">
              <Icon className="h-4 w-4 text-primary" />
            </div>

            <div className="min-w-0 flex-1">
              <p title={attachment.fileName} className="truncate text-xs font-medium">
                {attachment.fileName}
              </p>
              <p className="mt-0.5 text-[10px] text-muted-foreground">
                {formatFileSize(attachment.fileSize)}
              </p>
            </div>

            {safeUrl ? (
              <a
                href={safeUrl}
                download={attachment.fileName}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open attachment ${attachment.fileName}`}
                className="shrink-0 rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Download className="h-4 w-4" />
              </a>
            ) : (
              <span className="shrink-0 text-[10px] text-muted-foreground">
                Demo file
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}