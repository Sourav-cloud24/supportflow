"use client";

import { useRouter } from "next/navigation";

import { useAppDispatch } from "@/store/hooks";
import { resetFilters, selectTicket, setFilters } from "@/store/slices/uiSlice";

import type { TicketFilters } from "@/types/ticket.type";

export function useDashboardNavigation() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const openInbox = (filters?: Partial<TicketFilters>) => {
    dispatch(resetFilters());
    dispatch(selectTicket(null));

    if (filters) {
      dispatch(setFilters(filters));
    }

    router.push("/tickets");
  };

  const openTicket = (ticketId: string) => {
    dispatch(resetFilters());
    dispatch(selectTicket(ticketId));
    router.push("/tickets");
  };

  return {
    openInbox,
    openTicket,
  };
}