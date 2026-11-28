
import { LayoutDashboard, Inbox } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavigationItem {
  title: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

export const workspaceNavigation: NavigationItem[] = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Monitor customer support activity",
  },
  {
    title: "Ticket Inbox",
    href: "/tickets",
    icon: Inbox,
    description: "Manage customer support tickets",
  },
];

export const currentAgent = {
  id: "AGT-001",
  name: "Alex Morgan",
  email: "alex@supportflow.example",
  initials: "AM",
  role: "Support Agent",
};
