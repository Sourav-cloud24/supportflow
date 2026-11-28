
import { Flag } from "lucide-react";
import { TICKET_PRIORITY_CONFIG } from "@/constants/ticket.constants";
import type { TicketPriority } from "@/types/ticket.type";
import { cn } from "@/lib/utils";

interface PriorityBadgeProps {
  priority: TicketPriority;
  className?: string;
  showIcon?: boolean;
}

export default function PriorityBadge({ priority, className, showIcon = true }: PriorityBadgeProps) {
  const config = TICKET_PRIORITY_CONFIG[priority];

  return (
    <span className={cn(
      "inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-1 text-[11px] font-medium",
      config.className,
      className
    )}>
      {showIcon && <Flag className="h-3 w-3 shrink-0" strokeWidth={1.8} />}
      {config.label}
    </span>
  );
}
