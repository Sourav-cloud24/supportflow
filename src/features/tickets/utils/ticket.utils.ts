import { formatDistanceToNow, isToday, isYesterday, format, isValid, parseISO } from "date-fns";

export function formatTicketDate(value: string): string {
  const date = parseISO(value);

  return isValid(date) ? format(date, "dd MMM yyyy") : "—";
}

export function formatTicketDateTime(value: string): string {
  const date = new Date(value);

  return isValid(date) ? format(date, "dd MMM yyyy, hh:mm a") : "—";
}

export function formatMessageTime(value: string): string {
  const date = new Date(value);

  return isValid(date) ? format(date, "hh:mm a") : "—";
}

export function formatRelativeTime(value: string): string {
  const date = new Date(value);

  if (!isValid(date)) return "—";

  return formatDistanceToNow(date, { addSuffix: true });
}

export function formatTicketActivityTime(value: string, now: number): string {
  const date = new Date(value);

  if (!isValid(date)) return "—";

  const minutes = Math.max(0, Math.floor((now - date.getTime()) / 60000));

  if (minutes < 1) return "Now";
  if (minutes < 60) return `${minutes}m`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours}h`;

  const days = Math.floor(hours / 24);

  if (days < 7) return `${days}d`;

  return format(date, "dd MMM");
}

export function formatConversationDate(value: string): string {
  const date = new Date(value);

  if (!isValid(date)) return "—";
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";

  return format(date, "EEEE, dd MMMM yyyy");
}