export const MAX_MESSAGE_LENGTH = 5000;
export const MAX_ATTACHMENTS = 5;
export const MAX_ATTACHMENT_SIZE = 10 * 1024 * 1024;

export const SUPPORTED_ATTACHMENT_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "text/plain",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const SUPPORTED_ATTACHMENT_ACCEPT = SUPPORTED_ATTACHMENT_TYPES.join(",");

export const COMPOSER_EMOJIS = [
  "😀", "😊", "👍", "🙏", "✅", "👋", "🎉", "🙂",
  "💡", "📌", "🚀", "🙌", "🤝", "💬", "📎", "⭐",
];

export const CANNED_RESPONSES = [
  {
    id: "CR-001",
    title: "Initial acknowledgement",
    description: "Acknowledge a new support request",
    content: "Hello {{customerName}}, thank you for contacting our support team. We have received your request and are currently reviewing the issue.",
  },
  {
    id: "CR-002",
    title: "Request more information",
    description: "Ask the customer for additional details",
    content: "Hello {{customerName}}, could you please provide more information about the issue, including any error messages or relevant screenshots? This will help us investigate further.",
  },
  {
    id: "CR-003",
    title: "Investigation in progress",
    description: "Notify the customer about ongoing work",
    content: "Our team is currently investigating your issue. We will provide an update as soon as we have more information. Thank you for your patience.",
  },
  {
    id: "CR-004",
    title: "Issue resolved",
    description: "Confirm that the reported issue is resolved",
    content: "Hello {{customerName}}, we have resolved the reported issue. Please verify everything is working correctly and let us know if you need any further assistance.",
  },
  {
    id: "CR-005",
    title: "Follow-up",
    description: "Follow up on a previous conversation",
    content: "Hello {{customerName}}, we are following up on your support request. Could you please confirm whether you are still experiencing the issue?",
  },
  {
    id: "CR-006",
    title: "Closing acknowledgement",
    description: "Thank the customer before closing the ticket",
    content: "Thank you for contacting our support team. We are glad we could assist you. Please feel free to contact us again if you need any further assistance.",
  },
];