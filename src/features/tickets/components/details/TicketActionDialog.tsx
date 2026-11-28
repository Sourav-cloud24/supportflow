
"use client";

import { AlertTriangle, CircleCheck, RotateCcw } from "lucide-react";

import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { cn } from "@/lib/utils";

interface TicketActionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  variant?: "default" | "destructive" | "success";
  onConfirm: () => void;
}

export default function TicketActionDialog({
  open, onOpenChange, title, description, confirmLabel,
  cancelLabel = "Cancel", variant = "default", onConfirm,
}: TicketActionDialogProps) {
  const Icon = variant === "destructive"
    ? AlertTriangle
    : variant === "success" ? CircleCheck : RotateCcw;

  const handleConfirm = () => {
    onConfirm();
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-[calc(100%-2rem)] rounded-2xl sm:max-w-[420px]">
        <AlertDialogHeader>
          <div className={cn(
            "mb-2 flex h-12 w-12 items-center justify-center rounded-xl",
            variant === "destructive" && "bg-destructive/10 text-destructive",
            variant === "success" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
            variant === "default" && "bg-primary/10 text-primary"
          )}>
            <Icon className="h-6 w-6" strokeWidth={1.8} />
          </div>

          <AlertDialogTitle className="text-lg font-semibold tracking-tight">
            {title}
          </AlertDialogTitle>

          <AlertDialogDescription className="text-sm leading-6 text-muted-foreground">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-3 gap-2">
          <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>

          <AlertDialogAction
            onClick={handleConfirm}
            className={cn(
              variant === "destructive" && "bg-destructive text-destructive-foreground hover:bg-destructive/90",
              variant === "success" && "bg-emerald-600 text-white hover:bg-emerald-700"
            )}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
