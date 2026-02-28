// ==========================================
// Card Component
// ==========================================

import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "danger" | "warning" | "success";
  hoverable?: boolean;
  padded?: boolean;
}

const variantClasses: Record<string, string> = {
  default: "bg-slate-800/50 border-slate-700/50",
  danger: "bg-red-950/30 border-red-800/50",
  warning: "bg-yellow-950/30 border-yellow-800/50",
  success: "bg-green-950/30 border-green-800/50",
};

export function Card({
  children,
  variant = "default",
  hoverable = false,
  padded = true,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl border backdrop-blur-sm
        ${variantClasses[variant]}
        ${hoverable ? "hover:bg-slate-700/50 hover:border-slate-600/50 transition-all duration-200 cursor-pointer active:scale-[0.98]" : ""}
        ${padded ? "p-4" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
