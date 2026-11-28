
"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, UserRound, UserRoundMinus, UserRoundCheck } from "lucide-react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command, CommandEmpty, CommandGroup, CommandInput,
  CommandItem, CommandList, CommandSeparator,
} from "@/components/ui/command";

import UserAvatar from "@/components/common/UserAvatar";

import { useAppSelector } from "@/store/hooks";
import { selectAgents, selectCurrentAgent } from "@/store/selectors/ticketSelectors";

import { AGENT_AVAILABILITY_CONFIG, AGENT_ROLE_LABELS } from "@/constants/ticket.constants";
import { useTicketActions } from "../../hooks/useTicketActions";

import type { Ticket } from "@/types/ticket.type";
import { cn } from "@/lib/utils";

interface TicketAssignmentDropdownProps {
  ticket: Ticket;
  disabled?: boolean;
}

export default function TicketAssignmentDropdown({ ticket, disabled = false }: TicketAssignmentDropdownProps) {
  const [open, setOpen] = useState(false);

  const agents = useAppSelector(selectAgents);
  const currentAgent = useAppSelector(selectCurrentAgent);

  const { handleAssignment } = useTicketActions();

  const assignedAgent = agents.find((agent) => agent.agentId === ticket.assignedAgentId);

  const handleSelectAgent = (agentId: string | null) => {
    handleAssignment(ticket.ticketId, agentId);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-label={`Assigned agent: ${assignedAgent?.name ?? "Unassigned"}`}
            disabled={disabled}
            className="inline-flex h-8 min-w-0 max-w-full items-center gap-2 rounded-lg border border-border bg-card px-2 text-xs font-medium transition-colors hover:bg-muted disabled:opacity-50"
          >
            {assignedAgent ? (
              <>
                <UserAvatar
                  name={assignedAgent.name}
                  avatar={assignedAgent.avatar}
                  size="sm"
                  className="[&_[data-slot=avatar]]:size-5"
                />

                <span className="max-w-[130px] truncate">
                  {assignedAgent.name}
                </span>
              </>
            ) : (
              <>
                <UserRound className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span className="text-muted-foreground">Unassigned</span>
              </>
            )}

            <ChevronsUpDown className="ml-1 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          </button>
        }
      />

      <PopoverContent align="start" sideOffset={6} className="w-[300px] max-w-[calc(100vw-2rem)] overflow-hidden p-0">
        <Command>
          <CommandInput placeholder="Search support agents..." />

          <CommandList className="max-h-[340px]">
            <CommandEmpty>No matching agents found.</CommandEmpty>

            <CommandGroup heading="Quick Actions">
              {currentAgent && (
                <CommandItem
                  value="assign-to-myself"
                  keywords={["me", "myself", currentAgent.name]}
                  onSelect={() => handleSelectAgent(currentAgent.agentId)}
                  className="min-h-9 cursor-pointer gap-2.5 text-xs"
                >
                  <UserRoundCheck className="h-4 w-4 text-primary" />
                  <span className="flex-1">Assign to myself</span>

                  {ticket.assignedAgentId === currentAgent.agentId && (
                    <Check className="h-3.5 w-3.5 text-primary" />
                  )}
                </CommandItem>
              )}

              <CommandItem
                value="unassigned"
                keywords={["unassign", "remove agent", "none"]}
                onSelect={() => handleSelectAgent(null)}
                className="min-h-9 cursor-pointer gap-2.5 text-xs"
              >
                <UserRoundMinus className="h-4 w-4 text-muted-foreground" />
                <span className="flex-1">Unassigned</span>

                {ticket.assignedAgentId === null && (
                  <Check className="h-3.5 w-3.5 text-primary" />
                )}
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Support Team">
              {agents.map((agent) => {
                const availability = AGENT_AVAILABILITY_CONFIG[agent.availability];
                const isAssigned = ticket.assignedAgentId === agent.agentId;

                return (
                  <CommandItem
                    key={agent.agentId}
                    value={agent.agentId}
                    keywords={[agent.name, agent.email, AGENT_ROLE_LABELS[agent.role]]}
                    onSelect={() => handleSelectAgent(agent.agentId)}
                    className="min-h-[56px] cursor-pointer gap-2.5"
                  >
                    <UserAvatar
                      name={agent.name}
                      avatar={agent.avatar}
                      availability={agent.availability}
                      size="md"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <p className="truncate text-xs font-semibold">{agent.name}</p>

                        {agent.agentId === currentAgent?.agentId && (
                          <span className="text-[10px] text-muted-foreground">(You)</span>
                        )}
                      </div>

                      <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                        {AGENT_ROLE_LABELS[agent.role]}
                      </p>
                    </div>

                    <span className={cn("shrink-0 text-[10px] font-medium", availability.className)}>
                      {availability.label}
                    </span>

                    <Check className={cn(
                      "h-3.5 w-3.5 shrink-0 text-primary",
                      isAssigned ? "opacity-100" : "opacity-0"
                    )} />
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
