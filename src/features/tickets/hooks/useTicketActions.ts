"use client";

import { toast } from "sonner";

import { useAppDispatch, useAppStore } from "@/store/hooks";
import { MAX_MESSAGE_LENGTH } from "../constants/conversation.constants";

import {
  assignTicket,
  updateTicketStatus,
  updateTicketPriority,
  sendReply,
  addInternalNote,
  resolveTicket,
  closeTicket,
  reopenTicket,
} from "@/store/slices/supportSlice";

import { selectTicket } from "@/store/slices/uiSlice";
import {
  TICKET_STATUS_CONFIG,
  TICKET_PRIORITY_CONFIG,
} from "@/constants/ticket.constants";

import type { TicketStatus, TicketPriority } from "@/types/ticket.type";
import type { ComposerMode, MessageAttachment } from "@/types/message.type";

/* ========================== TICKET ACTIONS ========================== */

export function useTicketActions() {
  const dispatch = useAppDispatch();
  const store = useAppStore();

  function getTicketContext(ticketId: string) {
    const { support } = store.getState();

    const ticket = support.tickets.find((item) => item.ticketId === ticketId);
    const actor = support.agents.find(
      (agent) => agent.agentId === support.currentAgentId,
    );

    if (!ticket) {
      toast.error("Ticket not found.");
      return null;
    }

    if (!actor) {
      toast.error("Support agent not found.");
      return null;
    }

    return { ticket, actorId: actor.agentId };
  }

  /* Open Ticket */

  const handleSelectTicket = (ticketId: string) => {
    const context = getTicketContext(ticketId);

    if (!context) return;

    dispatch(selectTicket(ticketId));
  };

  /* Change Status */

  const handleStatusChange = (ticketId: string, status: TicketStatus) => {
    const context = getTicketContext(ticketId);

    if (!context || context.ticket.status === status) return;

    dispatch(
      updateTicketStatus({ ticketId, status, actorId: context.actorId }),
    );
    toast.success(
      `Ticket status updated to ${TICKET_STATUS_CONFIG[status].label}.`,
    );
  };

  /* Change Priority */

  const handlePriorityChange = (ticketId: string, priority: TicketPriority) => {
    const context = getTicketContext(ticketId);

    if (!context || context.ticket.priority === priority) return;

    dispatch(
      updateTicketPriority({ ticketId, priority, actorId: context.actorId }),
    );
    toast.success(
      `Ticket priority updated to ${TICKET_PRIORITY_CONFIG[priority].label}.`,
    );
  };

  /* Assign Ticket */

  const handleAssignment = (ticketId: string, agentId: string | null) => {
    const context = getTicketContext(ticketId);

    if (!context || context.ticket.assignedAgentId === agentId) return;

    const agent = store
      .getState()
      .support.agents.find((item) => item.agentId === agentId);

    if (agentId !== null && !agent) {
      toast.error("Selected support agent was not found.");
      return;
    }

    dispatch(assignTicket({ ticketId, agentId, actorId: context.actorId }));

    toast.success(
      agent
        ? `Ticket assigned to ${agent.name}.`
        : "Ticket unassigned successfully.",
    );
  };

  /* Reply / Internal Note */

const handleSendMessage = (
  ticketId: string,
  content: string,
  mode: ComposerMode,
  attachments: MessageAttachment[] = []
): boolean => {
  const context = getTicketContext(ticketId);

  if (!context) return false;

  const trimmedContent = content.trim();

  if (!trimmedContent) {
    toast.error("Please enter a message.");
    return false;
  }

  if (trimmedContent.length > MAX_MESSAGE_LENGTH) {
    toast.error(`Messages cannot exceed ${MAX_MESSAGE_LENGTH} characters.`);
    return false;
  }

  if (context.ticket.status === "closed") {
    toast.error("Reopen this ticket before adding messages.");
    return false;
  }

  const payload = {
    ticketId,
    senderId: context.actorId,
    content: trimmedContent,
    attachments,
  };

  if (mode === "internal_note") {
    dispatch(addInternalNote(payload));
    toast.success("Internal note added.");
  } else {
    dispatch(sendReply(payload));
    toast.success("Reply recorded successfully.");
  }

  return true;
};

  /* Resolve Ticket */

  const handleResolveTicket = (ticketId: string) => {
    const context = getTicketContext(ticketId);

    if (!context || context.ticket.status === "resolved") return;

    dispatch(resolveTicket({ ticketId, actorId: context.actorId }));
    toast.success("Ticket resolved successfully.");
  };

  /* Close Ticket */

  const handleCloseTicket = (ticketId: string) => {
    const context = getTicketContext(ticketId);

    if (!context || context.ticket.status === "closed") return;

    dispatch(closeTicket({ ticketId, actorId: context.actorId }));
    toast.success("Ticket closed successfully.");
  };

  /* Reopen Ticket */

  const handleReopenTicket = (ticketId: string) => {
    const context = getTicketContext(ticketId);

    if (!context) return;

    if (!["resolved", "closed"].includes(context.ticket.status)) {
      toast.info("This ticket is already active.");
      return;
    }

    dispatch(reopenTicket({ ticketId, actorId: context.actorId }));
    toast.success("Ticket reopened successfully.");
  };

  return {
    handleSelectTicket,
    handleStatusChange,
    handlePriorityChange,
    handleAssignment,
    handleSendMessage,
    handleResolveTicket,
    handleCloseTicket,
    handleReopenTicket,
  };
}
