
import type { ReactNode } from "react";
import AppLayout from "@/components/layout/AppLayout";

interface WorkspaceLayoutProps {
  children: ReactNode;
}

export default function WorkspaceLayout({ children }: WorkspaceLayoutProps) {
  return <AppLayout>{children}</AppLayout>;
}
