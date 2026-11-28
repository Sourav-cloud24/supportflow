export {};

export type AgentAvailability = "online" | "away" | "busy" | "offline";

export type AgentRole = "support_agent" | "senior_agent" | "team_lead";

export interface Agent {
  agentId: string;
  name: string;
  email: string;
  avatar: string | null;
  role: AgentRole;
  availability: AgentAvailability;
}
