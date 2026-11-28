"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headset, PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { currentAgent, workspaceNavigation } from "@/constants/navigation";
import { cn } from "@/lib/utils";

interface AppSidebarProps {
  collapsed?: boolean;
  mobile?: boolean;
  onToggle?: () => void;
  onNavigate?: () => void;
}

export default function AppSidebar({
  collapsed = false,
  mobile = false,
  onToggle,
  onNavigate,
}: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <TooltipProvider>
      <aside
        className={cn(
          "flex h-full shrink-0 flex-col bg-sidebar text-sidebar-foreground transition-[width] duration-300 ease-in-out",
          mobile ? "w-full" : "border-r border-sidebar-border",
          !mobile && (collapsed ? "w-[72px]" : "w-[240px]"),
        )}
      >
        {/* Brand */}
        <div
          className={cn(
            "flex h-16 shrink-0 items-center border-b border-sidebar-border",
            collapsed ? "justify-center px-2" : "justify-between px-4",
          )}
        >
          <Link
            href="/dashboard"
            onClick={onNavigate}
            aria-label="SupportFlow home"
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Headset className="h-5 w-5" strokeWidth={2} />
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <h1 className="truncate text-base font-semibold tracking-tight text-foreground">
                  SupportFlow
                </h1>
                <p className="text-[10px] font-medium text-muted-foreground">
                  CUSTOMER SUPPORT
                </p>
              </div>
            )}
          </Link>

          {!collapsed && !mobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              aria-label="Collapse sidebar"
              className="h-7 w-7 shrink-0 text-muted-foreground"
            >
              <PanelLeftClose className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex-1 overflow-y-auto px-3 py-5"
        >
          {!collapsed && (
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Workspace
            </p>
          )}

          <div className="space-y-1.5">
            {workspaceNavigation.map(({ title, href, icon: Icon }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);

              const navigationLink = (
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-label={title}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative flex h-10 items-center gap-3 rounded-lg text-sm font-medium transition-colors",
                    collapsed ? "justify-center px-0" : "px-3",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <Icon
                    className="h-[18px] w-[18px] shrink-0"
                    strokeWidth={1.8}
                  />

                  {!collapsed && <span className="truncate">{title}</span>}

                  {isActive && !collapsed && (
                    <span className="absolute right-0 h-5 w-[3px] rounded-l-full bg-primary" />
                  )}
                </Link>
              );

              return collapsed ? (
                <Tooltip key={href}>
                  <TooltipTrigger>{navigationLink}</TooltipTrigger>
                  <TooltipContent side="right" sideOffset={10}>
                    {title}
                  </TooltipContent>
                </Tooltip>
              ) : (
                <div key={href}>{navigationLink}</div>
              );
            })}
          </div>
        </nav>

        {/* Expand Sidebar */}
        {collapsed && !mobile && (
          <div className="flex justify-center px-3 pb-4">
            <Tooltip>
              <TooltipTrigger>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onToggle}
                  aria-label="Expand sidebar"
                  className="h-10 w-10 text-muted-foreground"
                >
                  <PanelLeftOpen className="h-[18px] w-[18px]" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Expand sidebar</TooltipContent>
            </Tooltip>
          </div>
        )}

        {/* Current Agent */}
        <div
          className={cn(
            "border-t border-sidebar-border p-3",
            collapsed && "flex justify-center",
          )}
        >
          <div
            className={cn(
              "flex items-center gap-3 rounded-xl",
              !collapsed && "bg-muted/60 p-2.5",
            )}
          >
            <Avatar className="h-9 w-9 shrink-0">
              <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                {currentAgent.initials}
              </AvatarFallback>
            </Avatar>

            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {currentAgent.name}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {currentAgent.role}
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </TooltipProvider>
  );
}
