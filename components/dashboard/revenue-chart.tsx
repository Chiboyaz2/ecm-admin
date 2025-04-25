"use client";

import { useMemo } from "react";
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  TooltipProps,
} from "recharts";
import { format, parseISO } from "date-fns";
import { TimeSeriesData } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface RevenueChartProps {
  data: TimeSeriesData[];
  height?: number;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <Card className="p-2 bg-background border shadow-lg text-sm">
        <p className="font-medium">{format(parseISO(label), "MMM d, yyyy")}</p>
        <p className="text-secondary-foreground">
          Revenue: {formatCurrency(payload[0].value as number)}
        </p>
        <p className="text-secondary-foreground">
          Orders: {payload[1].value}
        </p>
      </Card>
    );
  }

  return null;
};

export function RevenueChart({ data, height = 350 }: RevenueChartProps) {
  const formattedData = useMemo(() => {
    return data.map((d) => ({
      ...d,
      formattedDate: format(parseISO(d.date), "MMM d"),
    }));
  }, [data]);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart
        data={formattedData}
        margin={{ top: 10, right: 5, left: 5, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.8} />
            <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.8} />
            <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
        <XAxis 
          dataKey="formattedDate" 
          tick={{ fontSize: 12 }} 
          tickLine={false}
          axisLine={{ stroke: "hsl(var(--border))" }}
          interval="preserveStartEnd"
        />
        <YAxis 
          yAxisId="left"
          tick={{ fontSize: 12 }} 
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${value}`}
        />
        <YAxis 
          yAxisId="right"
          orientation="right"
          tick={{ fontSize: 12 }} 
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          yAxisId="left"
          type="monotone"
          dataKey="revenue"
          stroke="hsl(var(--chart-1))"
          strokeWidth={2}
          fill="url(#colorRevenue)"
          animationDuration={1000}
        />
        <Area
          yAxisId="right"
          type="monotone"
          dataKey="orders"
          stroke="hsl(var(--chart-2))"
          strokeWidth={2}
          fill="url(#colorOrders)"
          animationDuration={1500}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}