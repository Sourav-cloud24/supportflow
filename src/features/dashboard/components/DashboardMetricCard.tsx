"use client";

import { ArrowUpRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface DashboardMetricCardProps {
  label: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
  onClick?: () => void;
  className?: string;
}

export default function DashboardMetricCard({
  label, value, description, icon: Icon, iconClassName, onClick, className,
}: DashboardMetricCardProps) {
  const content = (
    <>
      <div className="flex items-center justify-between gap-2">
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", iconClassName)}>
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </div>

        {onClick && (
          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
        )}
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium leading-5 text-muted-foreground">{label}</p>

        <p className="mt-1.5 text-[30px] font-semibold leading-none tracking-tight tabular-nums">
          {value}
        </p>

        <p className="mt-3 text-[11px] leading-4 text-muted-foreground">
          {description}
        </p>
      </div>
    </>
  );

  const cardClasses = cn(
    "group min-w-0 rounded-xl border border-border bg-card p-4 text-left transition-colors sm:p-5",
    onClick && "hover:border-primary/30 hover:bg-primary/5",
    className
  );

  if (onClick) {
    return (
      <button type="button" aria-label={`View ${label.toLowerCase()}`} onClick={onClick} className={cardClasses}>
        {content}
      </button>
    );
  }

  return <div className={cardClasses}>{content}</div>;
}