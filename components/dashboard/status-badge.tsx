import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  inverted?: boolean;
  className?: string;
}

const statusConfig: Record<string, { color: string; invertedColor: string }> = {
  active: { color: "bg-green-100 text-green-700", invertedColor: "bg-green-500 text-white" },
  draft: { color: "bg-gray-100 text-gray-700", invertedColor: "bg-gray-500 text-white" },
  archived: { color: "bg-amber-100 text-amber-700", invertedColor: "bg-amber-500 text-white" },
  pending: { color: "bg-blue-100 text-blue-700", invertedColor: "bg-blue-500 text-white" },
  processing: { color: "bg-purple-100 text-purple-700", invertedColor: "bg-purple-500 text-white" },
  shipped: { color: "bg-indigo-100 text-indigo-700", invertedColor: "bg-indigo-500 text-white" },
  delivered: { color: "bg-green-100 text-green-700", invertedColor: "bg-green-500 text-white" },
  cancelled: { color: "bg-red-100 text-red-700", invertedColor: "bg-red-500 text-white" },
  completed: { color: "bg-green-100 text-green-700", invertedColor: "bg-green-500 text-white" },
  scheduled: { color: "bg-blue-100 text-blue-700", invertedColor: "bg-blue-500 text-white" },
};

export function StatusBadge({ status, inverted = false, className }: StatusBadgeProps) {
  const lowercaseStatus = status.toLowerCase();
  const config = statusConfig[lowercaseStatus] || { 
    color: "bg-gray-100 text-gray-700", 
    invertedColor: "bg-gray-500 text-white" 
  };
  
  return (
    <Badge 
      variant="outline" 
      className={cn(
        "font-normal capitalize",
        inverted ? config.invertedColor : config.color,
        className
      )}
    >
      {status}
    </Badge>
  );
}