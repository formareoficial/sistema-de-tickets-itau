import { TrendingDown, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend: {
    value: number;
    isPositive: boolean;
  };
  color?: "primary" | "success" | "warning" | "info";
}

const colorClasses = {
  primary: "from-primary/20 to-primary/5 text-primary",
  success: "from-green-500/20 to-green-500/5 text-green-500",
  warning: "from-amber-500/20 to-amber-500/5 text-amber-500",
  info: "from-blue-500/20 to-blue-500/5 text-blue-500",
};

export function StatsCard({
  title,
  value,
  icon,
  trend,
  color = "primary",
}: StatsCardProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/50 bg-secondary/30 dark:bg-sidebar p-6 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-2 group">
      <div
        className={`absolute inset-0 bg-linear-to-br ${colorClasses[color]} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div className="relative z-10 flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold tracking-tight">{value}</p>

          <div className="flex items-center gap-1">
            {trend.isPositive ? (
              <TrendingUp className="size-4 text-green-500" />
            ) : (
              <TrendingDown className="size-4 text-destructive" />
            )}
            <span
              className={`text-sm font-medium ${
                trend.isPositive ? "text-success" : "text-destructive"
              }`}
            >
              {trend.value}%
            </span>
            <span className="text-sm text-muted-foreground">
              vs mês passado
            </span>
          </div>
        </div>

        <div
          className={`flex size-12 items-center justify-center rounded-xl bg-linear-to-br ${colorClasses[color]}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
