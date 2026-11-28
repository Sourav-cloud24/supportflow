import type { Metadata } from "next";
import DashboardOverview from "@/features/dashboard/components/DashboardOverview";

export const metadata: Metadata = {
  title: "Support Overview",
  description: "Monitor customer support activity, ticket statistics and team workload.",
};

export default function DashboardPage() {
  return <DashboardOverview />;
}