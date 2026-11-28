import {
  Ticket, UserRoundPlus, Users, UserRoundMinus, RefreshCw,
  Flag, MessageSquare, MessageCircle, LockKeyhole,
  CircleCheck, CircleX, RotateCcw, type LucideIcon,
} from "lucide-react";

import type { ActivityType } from "@/types/activity.type";

interface ActivityDisplayConfig {
  icon: LucideIcon;
  className: string;
  iconClassName: string;
}

export const ACTIVITY_DISPLAY_CONFIG: Record<ActivityType, ActivityDisplayConfig> = {
  ticket_created: {
    icon: Ticket,
    className: "bg-blue-500/10",
    iconClassName: "text-blue-600 dark:text-blue-400",
  },
  ticket_assigned: {
    icon: UserRoundPlus,
    className: "bg-indigo-500/10",
    iconClassName: "text-indigo-600 dark:text-indigo-400",
  },
  ticket_reassigned: {
    icon: Users,
    className: "bg-violet-500/10",
    iconClassName: "text-violet-600 dark:text-violet-400",
  },
  ticket_unassigned: {
    icon: UserRoundMinus,
    className: "bg-slate-500/10",
    iconClassName: "text-slate-600 dark:text-slate-400",
  },
  status_changed: {
    icon: RefreshCw,
    className: "bg-amber-500/10",
    iconClassName: "text-amber-600 dark:text-amber-400",
  },
  priority_changed: {
    icon: Flag,
    className: "bg-orange-500/10",
    iconClassName: "text-orange-600 dark:text-orange-400",
  },
  agent_replied: {
    icon: MessageSquare,
    className: "bg-indigo-500/10",
    iconClassName: "text-indigo-600 dark:text-indigo-400",
  },
  customer_replied: {
    icon: MessageCircle,
    className: "bg-blue-500/10",
    iconClassName: "text-blue-600 dark:text-blue-400",
  },
  internal_note_added: {
    icon: LockKeyhole,
    className: "bg-amber-500/10",
    iconClassName: "text-amber-600 dark:text-amber-400",
  },
  ticket_resolved: {
    icon: CircleCheck,
    className: "bg-emerald-500/10",
    iconClassName: "text-emerald-600 dark:text-emerald-400",
  },
  ticket_closed: {
    icon: CircleX,
    className: "bg-slate-500/10",
    iconClassName: "text-slate-600 dark:text-slate-400",
  },
  ticket_reopened: {
    icon: RotateCcw,
    className: "bg-violet-500/10",
    iconClassName: "text-violet-600 dark:text-violet-400",
  },
};