"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ChartContainerProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  tabs?: string[];
  fullWidth?: boolean;
  className?: string;
}

export function ChartContainer({
  title,
  description,
  children,
  tabs,
  fullWidth = false,
  className,
}: ChartContainerProps) {
  const [activeTab, setActiveTab] = useState(tabs ? tabs[0] : null);

  return (
    <Card className={cn("h-full transition-all hover:shadow-md", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">{title}</CardTitle>
            {description && (
              <CardDescription>{description}</CardDescription>
            )}
          </div>
          {tabs && (
            <div className="flex space-x-1">
              {tabs.map((tab) => (
                <Button
                  key={tab}
                  variant={activeTab === tab ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab(tab)}
                  className="text-xs h-7 px-2"
                >
                  {tab}
                </Button>
              ))}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent
        className={cn(
          "px-1 pb-0",
          fullWidth ? "w-full" : "w-[99%] md:w-[98%] mx-auto"
        )}
      >
        {children}
      </CardContent>
    </Card>
  );
}