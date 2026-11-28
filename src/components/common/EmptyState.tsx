
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex min-h-[240px] flex-col items-center justify-center p-6 text-center", className)}>
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/10 bg-primary/5">
        <Icon className="h-6 w-6 text-primary/70" strokeWidth={1.8} />
      </div>

      <h3 className="mt-4 text-sm font-semibold text-foreground">{title}</h3>
      <p className="mt-1.5 max-w-xs text-xs leading-5 text-muted-foreground">{description}</p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
