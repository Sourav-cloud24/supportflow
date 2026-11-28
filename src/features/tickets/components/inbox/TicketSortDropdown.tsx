
"use client";

import { ArrowDownWideNarrow, Check, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectTicketSortBy } from "@/store/selectors/ticketSelectors";
import { setSortBy } from "@/store/slices/uiSlice";
import { TICKET_SORT_OPTIONS } from "@/constants/ticket.constants";

export default function TicketSortDropdown() {
  const dispatch = useAppDispatch();
  const sortBy = useAppSelector(selectTicketSortBy);

  const selectedOption = TICKET_SORT_OPTIONS.find(
    (option) => option.value === sortBy
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            aria-label="Sort tickets"
            className="h-7 gap-1.5 px-2 text-[11px] font-medium text-muted-foreground"
          >
            <ArrowDownWideNarrow className="h-3.5 w-3.5" />
            {selectedOption?.label ?? "Latest Activity"}
            <ChevronDown className="h-3 w-3" />
          </Button>
        }
      />

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel className="text-xs">
          Sort tickets by
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {TICKET_SORT_OPTIONS.map(({ value, label }) => (
          <DropdownMenuItem
            key={value}
            onClick={() => dispatch(setSortBy(value))}
            className="flex items-center justify-between text-xs"
          >
            {label}
            {sortBy === value && (
              <Check className="h-3.5 w-3.5 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
