
import { TICKET_STATUS_CONFIG } from "@/constants/ticket.constants";
import type { TicketStatus } from "@/types/ticket.type";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: TicketStatus;
  className?: string;
  showDot?: boolean;
}

export default function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  const config = TICKET_STATUS_CONFIG[status];

  return (
    <span className={cn(
      "inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium",
      config.className,
      className
    )}>
      {showDot && <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", config.dotClassName)} />}
      {config.label}
    </span>
  );
}
