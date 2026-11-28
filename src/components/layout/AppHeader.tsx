"use client";

import { usePathname } from "next/navigation";
import { ChevronRight, Menu, PanelLeft } from "lucide-react";
import WorkspaceSettings from "./WorkspaceSettings";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { currentAgent, workspaceNavigation } from "@/constants/navigation";
import ThemeToggle from "./ThemeToggle";

interface AppHeaderProps {
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
}

export default function AppHeader({
  onToggleSidebar,
  onOpenMobileMenu,
}: AppHeaderProps) {
  const pathname = usePathname();

  const currentPage = workspaceNavigation.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

  const pageTitle = currentPage?.title ?? "Workspace";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-4 sm:px-6">
      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="h-9 w-9 text-muted-foreground md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className="hidden h-9 w-9 text-muted-foreground md:inline-flex"
        >
          <PanelLeft className="h-[18px] w-[18px]" />
        </Button>

        <div className="hidden h-6 w-px bg-border md:block" />

        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden text-sm text-muted-foreground sm:inline">
            Workspace
          </span>
          <ChevronRight className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
          <h2 className="truncate text-sm font-semibold text-foreground">
            {pageTitle}
          </h2>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <WorkspaceSettings />

        <div className="h-7 w-px bg-border" />

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                className="h-10 gap-2 px-1.5 sm:px-2"
                aria-label="Support agent profile"
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                    {currentAgent.initials}
                  </AvatarFallback>
                </Avatar>

                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold leading-tight text-foreground">
                    {currentAgent.name}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
                    {currentAgent.role}
                  </p>
                </div>
              </Button>
            }
          />

<DropdownMenuContent align="end" className="w-60">
  <DropdownMenuGroup>
    <DropdownMenuLabel>
      <div className="flex flex-col gap-1">
        <span className="font-semibold">
          {currentAgent.name}
        </span>

        <span className="text-xs font-normal text-muted-foreground">
          {currentAgent.email}
        </span>
      </div>
    </DropdownMenuLabel>
  </DropdownMenuGroup>

  <DropdownMenuSeparator />

  <div className="flex items-center gap-2 px-2 py-2">
    <span className="h-2 w-2 rounded-full bg-success" />

    <span className="text-xs text-muted-foreground">
      {currentAgent.role}
    </span>
  </div>
</DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
