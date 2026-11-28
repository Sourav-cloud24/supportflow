export {};

export type MessageType = "customer" | "agent" | "internal_note";

export interface MessageAttachment {
  attachmentId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  url: string | null;
}

export interface Message {
  messageId: string;
  ticketId: string;
  senderId: string;
  messageType: MessageType;
  content: string;
  createdAt: string;
  attachments: MessageAttachment[];
}

export type ComposerMode = "reply" | "internal_note";

export interface CreateMessagePayload {
  ticketId: string;
  senderId: string;
  content: string;
  attachments?: MessageAttachment[];
}
