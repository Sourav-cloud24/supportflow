"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface CustomerPanelSectionProps {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
  count?: number;
  defaultOpen?: boolean;
  className?: string;
}

export default function CustomerPanelSection({
  title, icon: Icon, children, count, defaultOpen = true, className,
}: CustomerPanelSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const sectionId = useId();

  return (
    <section className={cn("border-t border-border", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={sectionId}
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center gap-2.5 px-4 py-3.5 text-left transition-colors hover:bg-muted/40"
      >
        <Icon className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />

        <span className="min-w-0 flex-1 text-xs font-semibold">{title}</span>

        {typeof count === "number" && (
          <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground tabular-nums">
            {count}
          </span>
        )}

        <ChevronDown className={cn("h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200", !open && "-rotate-90")} />
      </button>

      <div id={sectionId} hidden={!open} className="px-4 pb-4">
        {children}
      </div>
    </section>
  );
}