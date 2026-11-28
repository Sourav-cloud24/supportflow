
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AGENT_AVAILABILITY_CONFIG } from "@/constants/ticket.constants";
import type { AgentAvailability } from "@/types/agent.type";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
  name: string;
  avatar?: string | null;
  availability?: AgentAvailability;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const AVATAR_SIZES = {
  sm: "h-7 w-7 text-[10px]",
  md: "h-9 w-9 text-xs",
  lg: "h-12 w-12 text-sm",
  xl: "h-16 w-16 text-xl",
};

const AVAILABILITY_SIZES = {
  sm: "h-2.5 w-2.5",
  md: "h-3 w-3",
  lg: "h-3.5 w-3.5",
  xl: "h-4 w-4",
};

const AVATAR_COLORS = [
  "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300",
  "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
  "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
  "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300",
];

function getInitials(name: string) {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("") || "?";
}

function getAvatarColor(name: string) {
  const hash = Array.from(name).reduce((total, char) => total + char.charCodeAt(0), 0);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export default function UserAvatar({ name, avatar, availability, size = "md", className }: UserAvatarProps) {
  return (
    <div className={cn("relative inline-flex shrink-0", className)}>
      <Avatar className={cn(AVATAR_SIZES[size])}>
        {avatar && <AvatarImage src={avatar} alt={name} />}

        <AvatarFallback className={cn("font-semibold", getAvatarColor(name))}>
          {getInitials(name)}
        </AvatarFallback>
      </Avatar>

      {availability && (
        <span
          title={AGENT_AVAILABILITY_CONFIG[availability].label}
          role="img"
          aria-label={AGENT_AVAILABILITY_CONFIG[availability].label}
          className={cn(
            "absolute bottom-0 right-0 rounded-full border-2 border-card",
            AVAILABILITY_SIZES[size],
            AGENT_AVAILABILITY_CONFIG[availability].dotClassName
          )}
        />
      )}
    </div>
  );
}
