import { CalendarDays } from "lucide-react";
import { formatConversationDate } from "../../utils/ticket.utils";

interface ConversationDateSeparatorProps {
  date: string;
}

export default function ConversationDateSeparator({ date }: ConversationDateSeparatorProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="h-px flex-1 bg-border" />

      <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
        <CalendarDays className="h-3 w-3 text-muted-foreground" />
        <span className="text-[10px] font-medium text-muted-foreground">
          {formatConversationDate(date)}
        </span>
      </div>

      <div className="h-px flex-1 bg-border" />
    </div>
  );
}