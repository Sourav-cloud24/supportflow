"use client";

import { useState } from "react";
import { LockKeyhole, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import TicketActionDialog from "../details/TicketActionDialog";

import { useTicketActions } from "../../hooks/useTicketActions";

interface ClosedTicketBannerProps {
  ticketId: string;
}

export default function ClosedTicketBanner({ ticketId }: ClosedTicketBannerProps) {
  const [confirmationOpen, setConfirmationOpen] = useState(false);

  const { handleReopenTicket } = useTicketActions();

  const handleConfirm = () => {
    handleReopenTicket(ticketId);
    setConfirmationOpen(false);
  };

  return (
    <>
      <div className="shrink-0 border-t border-border bg-card px-3 py-4 sm:px-5">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3 rounded-xl border border-border bg-muted/40 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
            <LockKeyhole className="h-5 w-5 text-muted-foreground" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">This conversation is closed</p>

            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Reopen this ticket to send customer replies or add internal notes.
            </p>
          </div>

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setConfirmationOpen(true)}
            className="gap-1.5 border-primary/30 text-primary shadow-none hover:bg-primary/5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reopen Ticket
          </Button>
        </div>
      </div>

      <TicketActionDialog
        open={confirmationOpen}
        onOpenChange={setConfirmationOpen}
        title="Reopen this ticket?"
        description={`Ticket ${ticketId} will return to Open status. You will be able to continue the customer conversation.`}
        confirmLabel="Reopen Ticket"
        onConfirm={handleConfirm}
      />
    </>
  );
}