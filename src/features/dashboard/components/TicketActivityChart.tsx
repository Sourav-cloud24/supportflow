"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { Activity, CalendarDays } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { useAppSelector } from "@/store/hooks";
import { selectWeeklyTicketTrends } from "@/store/selectors/dashboardSelectors";

interface TicketActivityChartProps {
  dateKey: string;
}

export default function TicketActivityChart({ dateKey }: TicketActivityChartProps) {
  const chartData = useAppSelector((state) =>
    dateKey ? selectWeeklyTicketTrends(state, dateKey) : null
  );

  const totalReceived = chartData?.reduce((total, item) => total + item.received, 0) ?? 0;
  const totalResolved = chartData?.reduce((total, item) => total + item.resolved, 0) ?? 0;

  return (
    <Card className="min-w-0 gap-0 rounded-xl py-0 shadow-none">
      <CardContent className="space-y-5 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Activity className="h-4 w-4 text-primary" />
            </div>

            <div>
              <h2 className="text-sm font-semibold">Ticket Activity</h2>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Incoming and resolved support tickets
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" />
            Last 7 days
          </div>
        </div>

        <div className="flex flex-wrap gap-5 border-b border-border pb-4">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-[11px] text-muted-foreground">Received</span>
            </div>

            <p className="mt-1.5 text-2xl font-semibold tabular-nums">
              {chartData ? totalReceived : "—"}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[11px] text-muted-foreground">Resolved per day</span>
            </div>

            <p className="mt-1.5 text-2xl font-semibold tabular-nums">
              {chartData ? totalResolved : "—"}
            </p>
          </div>
        </div>

        {!chartData ? (
          <Skeleton className="h-[270px] w-full rounded-lg" />
        ) : (
          <div role="img" aria-label="Line chart showing tickets received and resolved over the last seven days" className="h-[270px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 12, right: 12, bottom: 0, left: -20 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" vertical={false} />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tickMargin={12}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />

                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tickMargin={8}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />

                <Tooltip
                  labelFormatter={(label, payload) => payload?.[0]?.payload?.date ?? label}
                  contentStyle={{
                    backgroundColor: "var(--popover)",
                    color: "var(--popover-foreground)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  labelStyle={{ color: "var(--foreground)", fontWeight: 600 }}
                />

                <Line
                  type="monotone"
                  dataKey="received"
                  name="Received"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  dot={{ r: 3, strokeWidth: 0, fill: "var(--primary)" }}
                  activeDot={{ r: 5 }}
                  isAnimationActive={false}
                />

                <Line
                  type="monotone"
                  dataKey="resolved"
                  name="Resolved"
                  stroke="var(--success)"
                  strokeWidth={2.5}
                  dot={{ r: 3, strokeWidth: 0, fill: "var(--success)" }}
                  activeDot={{ r: 5 }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {chartData && (
          <details className="text-xs text-muted-foreground">
            <summary className="cursor-pointer">View chart data</summary>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="py-2">Date</th>
                    <th>Received</th>
                    <th>Resolved</th>
                  </tr>
                </thead>
                <tbody>
                  {chartData.map((item) => (
                    <tr key={item.date} className="border-b last:border-0">
                      <td className="py-2">{item.date}</td>
                      <td>{item.received}</td>
                      <td>{item.resolved}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}
      </CardContent>
    </Card>
  );
}