import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  change?: {
    value: number;
    trend: "up" | "down" | "neutral";
  };
  className?: string;
}

export function StatsCard({ title, value, icon, change, className }: StatsCardProps) {
  return (
    <Card className={cn("transition-all hover:shadow-md", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center text-foreground">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p 
            className={cn(
              "text-xs mt-1",
              change.trend === "up" ? "text-green-600" : 
              change.trend === "down" ? "text-red-600" : 
              "text-muted-foreground"
            )}
          >
            {change.trend === "up" ? "↑" : change.trend === "down" ? "↓" : "•"}{" "}
            {Math.abs(change.value)}% from last period
          </p>
        )}
      </CardContent>
    </Card>
  );
}