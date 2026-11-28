
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export default function LoadingState({ title = "Loading...", description, className }: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite" className={cn("flex min-h-[240px] flex-col items-center justify-center p-6 text-center", className)}>
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <h3 className="mt-4 text-sm font-medium text-foreground">{title}</h3>
      {description && <p className="mt-1.5 text-xs text-muted-foreground">{description}</p>}
    </div>
  );
}
