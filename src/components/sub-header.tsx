import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

interface SubHeaderProps extends ComponentProps<"div"> {
  title: string;
  children?: ReactNode;
}

export function SubHeader({ title, children, className }: SubHeaderProps) {
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <h3 className="font-semibold text-2xl">{title}</h3>
      {children && children}
    </div>
  );
}
