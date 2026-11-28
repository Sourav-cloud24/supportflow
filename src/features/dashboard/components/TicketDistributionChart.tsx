"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { ChartPie, ChevronRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { useAppSelector } from "@/store/hooks";
import { selectTicketStatusDistribution } from "@/store/selectors/dashboardSelectors";

import { useDashboardNavigation } from "../hooks/useDashboardNavigation";
import { calculatePercentage } from "../utils/dashboard.utils";

interface TicketDistributionChartProps {
  isReady: boolean;
}

export default function TicketDistributionChart({ isReady }: TicketDistributionChartProps) {
  const distribution = useAppSelector(selectTicketStatusDistribution);
  const { openInbox } = useDashboardNavigation();

  const totalTickets = distribution.reduce((total, item) => total + item.value, 0);
  const chartData = distribution.filter((item) => item.value > 0);

  return (
    <Card className="min-w-0 gap-0 rounded-xl py-0 shadow-none">
      <CardContent className="space-y-4 p-4 sm:p-5">
        <div className="flex items-start gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <ChartPie className="h-4 w-4 text-primary" />
          </div>

          <div>
            <h2 className="text-sm font-semibold">Ticket Distribution</h2>
            <p className="mt-1 text-[11px] text-muted-foreground">Tickets grouped by current status</p>
          </div>
        </div>

        {!isReady ? (
          <Skeleton className="mx-auto h-[200px] w-full rounded-lg" />
        ) : (
          <div role="img" aria-label={`Ticket status donut chart containing ${totalTickets} tickets`} className="relative mx-auto h-[200px] w-full">
            {totalTickets > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={88}
                    paddingAngle={3}
                    stroke="none"
                    isAnimationActive={false}
                  >
                    {chartData.map((item) => (
                      <Cell key={item.status} fill={item.fill} />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                    itemStyle={{ color: "var(--foreground)" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-44 w-44 rounded-full border-[23px] border-muted" />
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-3xl font-semibold tracking-tight tabular-nums">{totalTickets}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Total Tickets</p>
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          {distribution.map((item) => (
            <button
              key={item.status}
              type="button"
              aria-label={`View ${item.name} tickets, ${item.value} total`}
              onClick={() => openInbox({ status: item.status })}
              className="group flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors hover:bg-muted/60"
            >
              <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: item.fill }} />

              <span className="min-w-0 flex-1 text-xs text-muted-foreground group-hover:text-foreground">
                {item.name}
              </span>

              <span className="text-xs font-semibold tabular-nums">{item.value}</span>

              <span className="w-9 text-right text-[10px] text-muted-foreground tabular-nums">
                {calculatePercentage(item.value, totalTickets)}%
              </span>

              <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/60 group-hover:text-primary" />
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}