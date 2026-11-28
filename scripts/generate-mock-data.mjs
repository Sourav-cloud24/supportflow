
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

/* ========================== CONFIGURATION ========================== */

const DATA_DIRECTORY = path.resolve(process.cwd(), "src/data");
const TOTAL_TICKETS = 40;
const CURRENT_AGENT_ID = "AGT-001";

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;
const NOW = new Date();

const STATUSES = ["open", "in_progress", "waiting_for_customer", "resolved", "closed"];
const PRIORITIES = ["low", "medium", "high", "urgent"];

const STATUS_LABELS = {
  open: "Open",
  in_progress: "In Progress",
  waiting_for_customer: "Waiting for Customer",
  resolved: "Resolved",
  closed: "Closed",
};

/* ========================== HELPERS ========================== */

const createId = (prefix, number) => `${prefix}-${String(number).padStart(3, "0")}`;

const addMinutes = (date, minutes) => new Date(date.getTime() + minutes * MINUTE).toISOString();

const toEmailName = (name) => name.toLowerCase().replace(/\s+/g, ".");

const getTodayTimestamp = (index) => {
  const startOfDay = new Date(NOW);
  startOfDay.setHours(0, 0, 0, 0);

  const elapsedToday = NOW.getTime() - startOfDay.getTime();
  const fraction = 0.5 + (index % 10) * 0.04;

  return new Date(startOfDay.getTime() + elapsedToday * fraction);
};

/* ========================== CUSTOMER DATA ========================== */

const customerProfiles = [
  { name: "John Smith", company: "ABC Technologies", customerSince: "2024-01-15" },
  { name: "Sarah Wilson", company: "CloudPoint Solutions", customerSince: "2024-03-20" },
  { name: "Michael Brown", company: "Northstar Consulting", customerSince: "2023-11-10" },
  { name: "Emma Davis", company: "BrightPath Digital", customerSince: "2025-02-12" },
  { name: "David Johnson", company: "Vertex Systems", customerSince: "2024-07-08" },
  { name: "Olivia Taylor", company: "BlueWave Media", customerSince: "2025-04-16" },
  { name: "Daniel Anderson", company: "Summit Financial", customerSince: "2023-09-25" },
  { name: "Sophia Martinez", company: "Nova Creative", customerSince: "2024-05-03" },
  { name: "James Thomas", company: "CoreLink Services", customerSince: "2025-01-07" },
  { name: "Isabella Moore", company: "Greenfield Solutions", customerSince: "2024-08-19" },
  { name: "Ethan Jackson", company: "PixelWorks Studio", customerSince: "2025-06-11" },
  { name: "Charlotte White", company: "Oakwood Enterprises", customerSince: "2024-02-14" },
  { name: "Benjamin Harris", company: "PrimeTech Group", customerSince: "2023-12-05" },
  { name: "Amelia Clark", company: "Elevate Business", customerSince: "2025-03-21" },
  { name: "Lucas Lewis", company: "Silverline Networks", customerSince: "2024-10-09" },
];

const customers = customerProfiles.map((customer, index) => ({
  customerId: createId("CUS", index + 1),
  name: customer.name,
  email: `${toEmailName(customer.name)}@example.com`,
  phone: `+27 00 000 ${String(1001 + index)}`,
  company: customer.company,
  avatar: null,
  customerSince: customer.customerSince,
}));

/* ========================== SUPPORT AGENTS ========================== */

const agentProfiles = [
  { name: "Alex Morgan", role: "support_agent", availability: "online" },
  { name: "Emily Davis", role: "senior_agent", availability: "busy" },
  { name: "James Lee", role: "support_agent", availability: "away" },
  { name: "Sarah Mitchell", role: "team_lead", availability: "online" },
  { name: "Ryan Parker", role: "support_agent", availability: "offline" },
  { name: "Natalie Scott", role: "senior_agent", availability: "online" },
];

const agents = agentProfiles.map((agent, index) => ({
  agentId: createId("AGT", index + 1),
  name: agent.name,
  email: `${toEmailName(agent.name)}@supportflow.example`,
  avatar: null,
  role: agent.role,
  availability: agent.availability,
}));

/* ========================== SUPPORT SCENARIOS ========================== */

const scenarios = [
  {
    subject: "Unable to log in to my account",
    customerMessage: "I have been trying to log in since this morning, but the application keeps showing an invalid credentials error.",
    agentReply: "Thank you for contacting support. I will investigate your account access issue. Could you confirm whether you recently changed your password?",
    customerFollowUp: "Yes, I changed my password yesterday. The new password is not working either.",
    internalNote: "Review account lockout events and verify the password reset history.",
    waitingReply: "Could you confirm the approximate time of your last successful login and the browser you are using?",
    resolutionReply: "We have restored your account access. Please use the password reset option and try signing in again.",
  },
  {
    subject: "Subscription payment failed",
    customerMessage: "My monthly subscription payment failed, even though the card details are correct.",
    agentReply: "I understand your concern. I will review the payment transaction and check the subscription status.",
    customerFollowUp: "The payment was attempted twice, but I have not received any confirmation.",
    internalNote: "Check payment gateway transaction references and verify whether any duplicate authorization exists.",
    waitingReply: "Please provide the transaction reference and the last four digits of your payment card. Do not share the full card number.",
    resolutionReply: "The payment issue has been corrected and your subscription is active again. No duplicate payment was recorded.",
  },
  {
    subject: "Unable to download invoice",
    customerMessage: "I am trying to download the invoice for my latest subscription payment, but the download button is not working.",
    agentReply: "I will check the invoice generation status and verify the available download options.",
    customerFollowUp: "The invoice appears in my billing history, but nothing happens when I click Download.",
    internalNote: "Verify the invoice file reference and document generation status.",
    waitingReply: "Could you share the invoice reference number and confirm whether the same issue occurs in another browser?",
    resolutionReply: "Your invoice has been regenerated successfully. You can now download it from the billing history section.",
  },
  {
    subject: "Application dashboard is not loading",
    customerMessage: "The dashboard remains on the loading screen and does not display any information.",
    agentReply: "We are investigating the dashboard loading issue. Could you tell me when you first noticed the problem?",
    customerFollowUp: "It started after the latest application update. Other pages are loading correctly.",
    internalNote: "Investigate dashboard request failures and check whether the issue is related to the latest release.",
    waitingReply: "Please confirm your browser version and whether clearing the browser cache makes any difference.",
    resolutionReply: "The dashboard issue has been resolved. Please refresh the application and verify that your information is displayed correctly.",
  },
  {
    subject: "Request to upgrade subscription plan",
    customerMessage: "Our company has added new team members, and we would like to upgrade our existing subscription plan.",
    agentReply: "I can assist with your subscription upgrade. I will review your current plan and available upgrade options.",
    customerFollowUp: "We need access for approximately ten additional users.",
    internalNote: "Review the current subscription allocation and suitable upgrade plans.",
    waitingReply: "Please confirm the required number of user accounts and whether you prefer monthly or annual billing.",
    resolutionReply: "Your subscription upgrade has been processed. The additional user allocation is now available.",
  },
  {
    subject: "Email notifications are not being received",
    customerMessage: "I am no longer receiving email notifications for important updates in my account.",
    agentReply: "I will review your notification preferences and check whether emails are being delivered correctly.",
    customerFollowUp: "My notification settings are enabled, and I have already checked the spam folder.",
    internalNote: "Review notification preferences and inspect the email delivery event history.",
    waitingReply: "Could you confirm the email address registered on your account and the last notification you received?",
    resolutionReply: "Your notification delivery settings have been corrected. New email notifications should now arrive normally.",
  },
  {
    subject: "Unable to upload documents",
    customerMessage: "Whenever I upload a PDF document, the application displays an upload failed message.",
    agentReply: "I will investigate the file upload issue. Please confirm the document format and approximate file size.",
    customerFollowUp: "The file is a PDF and is approximately 4 MB. Other PDF files are also failing.",
    internalNote: "Review file upload validation, storage availability and supported document formats.",
    waitingReply: "Please confirm whether the issue also occurs with a smaller PDF document.",
    resolutionReply: "The document upload issue has been resolved. You can now retry uploading your PDF files.",
  },
  {
    subject: "Team member cannot access workspace",
    customerMessage: "One of our recently added team members cannot access the company workspace.",
    agentReply: "I will review the team invitation and workspace access settings for the affected member.",
    customerFollowUp: "The team member accepted the invitation, but the workspace is not appearing.",
    internalNote: "Verify the invitation status, workspace membership and assigned access permissions.",
    waitingReply: "Please confirm the invited team member's email address and whether they can access their account.",
    resolutionReply: "The workspace membership has been corrected. The team member can now access the company workspace.",
  },
];

/* ========================== DATA COLLECTIONS ========================== */

const tickets = [];
const messages = [];
const activities = [];

let messageSequence = 1;
let activitySequence = 1;

/* ========================== ACTIVITY CREATION ========================== */

function addActivity({
  ticketId, actorId, actorType, activityType,
  description, createdAt, previousValue = null, newValue = null,
}) {
  const activity = {
    activityId: createId("ACT", activitySequence++),
    ticketId,
    actorId,
    actorType,
    activityType,
    description,
    previousValue,
    newValue,
    createdAt,
  };

  activities.push(activity);
  return activity;
}

/* ========================== MESSAGE CREATION ========================== */

function addMessage({ ticketId, senderId, messageType, content, createdAt, recordActivity = true }) {
  const message = {
    messageId: createId("MSG", messageSequence++),
    ticketId,
    senderId,
    messageType,
    content,
    createdAt,
    attachments: [],
  };

  messages.push(message);

  if (recordActivity) {
    const activityConfig = {
      customer: {
        activityType: "customer_replied",
        description: "Customer replied to the ticket.",
        actorType: "customer",
      },
      agent: {
        activityType: "agent_replied",
        description: "Support agent replied to the customer.",
        actorType: "agent",
      },
      internal_note: {
        activityType: "internal_note_added",
        description: "Support agent added an internal note.",
        actorType: "agent",
      },
    };

    const config = activityConfig[messageType];

    addActivity({
      ticketId,
      actorId: senderId,
      actorType: config.actorType,
      activityType: config.activityType,
      description: config.description,
      createdAt,
    });
  }

  return message;
}

/* ========================== STATUS ACTIVITY ========================== */

function addStatusActivity({ ticketId, agentId, previousStatus, newStatus, createdAt }) {
  const activityType =
    newStatus === "resolved" ? "ticket_resolved" :
    newStatus === "closed" ? "ticket_closed" :
    "status_changed";

  addActivity({
    ticketId,
    actorId: agentId,
    actorType: "agent",
    activityType,
    description: `Ticket status changed from ${STATUS_LABELS[previousStatus]} to ${STATUS_LABELS[newStatus]}.`,
    previousValue: previousStatus,
    newValue: newStatus,
    createdAt,
  });
}

/* ========================== GENERATE SUPPORT TICKETS ========================== */

for (let index = 0; index < TOTAL_TICKETS; index++) {
  const ticketId = `TKT-${1001 + index}`;

  const customer = customers[(index * 7 + Math.floor(index / customers.length)) % customers.length];
  const agent = agents[index % agents.length];
  const scenario = scenarios[index % scenarios.length];

  const status = STATUSES[index % STATUSES.length];
  const priority = PRIORITIES[(index + Math.floor(index / 5)) % PRIORITIES.length];

  const isUnassigned = status === "open" && Math.floor(index / 5) % 2 === 0;
  const isResolvedToday = status === "resolved" && index < 20;

  const endDate = isResolvedToday
    ? getTodayTimestamp(index)
    : new Date(NOW.getTime() - (index % 7) * DAY - (index + 1) * 15 * MINUTE);

  const startDate = new Date(endDate.getTime() - 90 * MINUTE);
  const createdAt = startDate.toISOString();

  const ticket = {
    ticketId,
    customerId: customer.customerId,
    assignedAgentId: isUnassigned ? null : agent.agentId,
    subject: scenario.subject,
    status,
    priority,
    isUnread: status === "open",
    createdAt,
    updatedAt: createdAt,
    firstResponseAt: null,
    resolvedAt: null,
    closedAt: null,
  };

  /* Ticket Created */

  addActivity({
    ticketId,
    actorId: customer.customerId,
    actorType: "customer",
    activityType: "ticket_created",
    description: `${customer.name} created a support ticket.`,
    newValue: "open",
    createdAt,
  });

  /* Initial Customer Message */

  addMessage({
    ticketId,
    senderId: customer.customerId,
    messageType: "customer",
    content: scenario.customerMessage,
    createdAt,
    recordActivity: false,
  });

  /* Agent Assignment */

  if (!isUnassigned) {
    addActivity({
      ticketId,
      actorId: CURRENT_AGENT_ID,
      actorType: "agent",
      activityType: "ticket_assigned",
      description: `Ticket assigned to ${agent.name}.`,
      previousValue: null,
      newValue: agent.agentId,
      createdAt: addMinutes(startDate, 2),
    });
  }

  /* Unassigned Open Ticket */

  if (isUnassigned) {
    tickets.push(ticket);
    continue;
  }

  /* Move to In Progress */

  if (status !== "open") {
    addStatusActivity({
      ticketId,
      agentId: agent.agentId,
      previousStatus: "open",
      newStatus: "in_progress",
      createdAt: addMinutes(startDate, 5),
    });
  }

  /* First Agent Response */

  const firstResponseAt = addMinutes(startDate, 8 + index % 10);

  addMessage({
    ticketId,
    senderId: agent.agentId,
    messageType: "agent",
    content: `Hello ${customer.name.split(" ")[0]}, ${scenario.agentReply}`,
    createdAt: firstResponseAt,
  });

  ticket.firstResponseAt = firstResponseAt;

  /* Customer Follow-up */

  addMessage({
    ticketId,
    senderId: customer.customerId,
    messageType: "customer",
    content: scenario.customerFollowUp,
    createdAt: addMinutes(startDate, 20),
  });

  /* Internal Support Note */

  if (["in_progress", "resolved", "closed"].includes(status)) {
    addMessage({
      ticketId,
      senderId: agent.agentId,
      messageType: "internal_note",
      content: scenario.internalNote,
      createdAt: addMinutes(startDate, 30),
    });
  }

  /* Waiting for Customer */

  if (status === "waiting_for_customer") {
    addMessage({
      ticketId,
      senderId: agent.agentId,
      messageType: "agent",
      content: scenario.waitingReply,
      createdAt: addMinutes(startDate, 40),
    });

    addStatusActivity({
      ticketId,
      agentId: agent.agentId,
      previousStatus: "in_progress",
      newStatus: "waiting_for_customer",
      createdAt: addMinutes(startDate, 41),
    });
  }

  /* Resolved / Closed Tickets */

  if (status === "resolved" || status === "closed") {
    addMessage({
      ticketId,
      senderId: agent.agentId,
      messageType: "agent",
      content: scenario.resolutionReply,
      createdAt: addMinutes(startDate, 65),
    });

    const resolvedAt = addMinutes(startDate, status === "resolved" ? 90 : 75);

    ticket.resolvedAt = resolvedAt;

    addStatusActivity({
      ticketId,
      agentId: agent.agentId,
      previousStatus: "in_progress",
      newStatus: "resolved",
      createdAt: resolvedAt,
    });
  }

  /* Close Ticket */

  if (status === "closed") {
    const closedAt = addMinutes(startDate, 90);

    ticket.closedAt = closedAt;

    addStatusActivity({
      ticketId,
      agentId: agent.agentId,
      previousStatus: "resolved",
      newStatus: "closed",
      createdAt: closedAt,
    });
  }

  /* Calculate Last Activity */

  const ticketActivities = activities.filter((activity) => activity.ticketId === ticketId);
  const latestActivity = ticketActivities.at(-1);

  ticket.updatedAt = latestActivity?.createdAt ?? createdAt;

  tickets.push(ticket);
}

/* ========================== SORT DATA ========================== */

tickets.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

messages.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

activities.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

/* ========================== VALIDATE RELATIONSHIPS ========================== */

function validateData() {
  const customerIds = new Set(customers.map((customer) => customer.customerId));
  const agentIds = new Set(agents.map((agent) => agent.agentId));
  const ticketIds = new Set(tickets.map((ticket) => ticket.ticketId));

  for (const ticket of tickets) {
    if (!customerIds.has(ticket.customerId)) {
      throw new Error(`Invalid customer reference: ${ticket.ticketId}`);
    }

    if (ticket.assignedAgentId && !agentIds.has(ticket.assignedAgentId)) {
      throw new Error(`Invalid agent reference: ${ticket.ticketId}`);
    }

    if (!STATUSES.includes(ticket.status) || !PRIORITIES.includes(ticket.priority)) {
      throw new Error(`Invalid ticket status or priority: ${ticket.ticketId}`);
    }
  }

  for (const message of messages) {
    if (!ticketIds.has(message.ticketId)) {
      throw new Error(`Invalid message ticket reference: ${message.messageId}`);
    }

    const validSender = message.messageType === "customer"
      ? customerIds.has(message.senderId)
      : agentIds.has(message.senderId);

    if (!validSender) {
      throw new Error(`Invalid message sender: ${message.messageId}`);
    }
  }

  for (const activity of activities) {
    if (!ticketIds.has(activity.ticketId)) {
      throw new Error(`Invalid activity ticket reference: ${activity.activityId}`);
    }

    if (activity.actorType === "customer" && !customerIds.has(activity.actorId)) {
      throw new Error(`Invalid customer activity actor: ${activity.activityId}`);
    }

    if (activity.actorType === "agent" && !agentIds.has(activity.actorId)) {
      throw new Error(`Invalid agent activity actor: ${activity.activityId}`);
    }
  }
}

/* ========================== WRITE JSON FILES ========================== */

async function writeJson(fileName, data) {
  const filePath = path.join(DATA_DIRECTORY, fileName);

  await writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf-8");

  console.log(`[CREATED] ${fileName} - ${data.length} records`);
}

async function generateMockData() {
  validateData();

  await mkdir(DATA_DIRECTORY, { recursive: true });

  await Promise.all([
    writeJson("customers.json", customers),
    writeJson("agents.json", agents),
    writeJson("tickets.json", tickets),
    writeJson("messages.json", messages),
    writeJson("activities.json", activities),
  ]);

  console.log("\n========================================");
  console.log("SUPPORTFLOW MOCK DATA GENERATED");
  console.log("========================================");

  console.log(`Customers:  ${customers.length}`);
  console.log(`Agents:     ${agents.length}`);
  console.log(`Tickets:    ${tickets.length}`);
  console.log(`Messages:   ${messages.length}`);
  console.log(`Activities: ${activities.length}`);

  console.log("\nTicket Status Distribution:");

  console.table(STATUSES.map((status) => ({
    status: STATUS_LABELS[status],
    count: tickets.filter((ticket) => ticket.status === status).length,
  })));

  console.log("\nTicket Priority Distribution:");

  console.table(PRIORITIES.map((priority) => ({
    priority,
    count: tickets.filter((ticket) => ticket.priority === priority).length,
  })));

  console.log("\nAll reference validations passed.");
}

generateMockData().catch((error) => {
  console.error("Mock data generation failed:", error);
  process.exitCode = 1;
});
