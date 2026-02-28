// ==========================================
// Emergency Card Component — Ultra Premium v3
// ==========================================

import { ArrowUpRight, Clock, ListChecks } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { EmergencyCategory, SeverityLevel } from "../../types/emergency";

interface EmergencyCardProps {
  category: EmergencyCategory;
}

const SEVERITY_CONFIG: Record<
  SeverityLevel,
  { label: string; badge: string; accent: string; glow: string }
> = {
  critical: {
    label: "Critical",
    badge: "badge-critical",
    accent: "severity-critical",
    glow: "hover:shadow-[0_0_30px_rgba(239,68,68,0.08)]",
  },
  high: {
    label: "High",
    badge: "badge-high",
    accent: "severity-high",
    glow: "hover:shadow-[0_0_30px_rgba(245,158,11,0.08)]",
  },
  medium: {
    label: "Medium",
    badge: "badge-medium",
    accent: "severity-medium",
    glow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.08)]",
  },
  low: {
    label: "Low",
    badge: "badge-low",
    accent: "severity-low",
    glow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.08)]",
  },
};

export function EmergencyCard({ category }: EmergencyCardProps) {
  const navigate = useNavigate();
  const config = SEVERITY_CONFIG[category.severity] || SEVERITY_CONFIG.medium;

  const totalMinutes = Math.round(
    category.steps.reduce((sum, s) => sum + (s.duration_seconds || 30), 0) / 60,
  );

  return (
    <button
      onClick={() => navigate(`/emergencies/${category.id}`)}
      className={`w-full text-left card-premium rounded-2xl ${config.accent} ${config.glow} overflow-hidden group transition-all duration-300 hover:-translate-y-0.5`}
    >
      <div className="p-4 pl-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-white text-[15px] leading-snug group-hover:text-indigo-300 transition-colors">
            {category.name}
          </h3>
          <div className="w-7 h-7 rounded-lg bg-slate-700/30 flex items-center justify-center group-hover:bg-indigo-500/15 transition-colors flex-shrink-0">
            <ArrowUpRight
              size={14}
              className="text-slate-500 group-hover:text-indigo-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </div>
        </div>

        {/* Description */}
        <p className="text-[13px] text-slate-400 line-clamp-2 leading-relaxed mb-3">
          {category.description}
        </p>

        {/* Footer: metadata + severity badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <ListChecks size={12} />
              {category.steps.length} steps
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} />~{totalMinutes} min
            </span>
          </div>
          <span className={`badge ${config.badge}`}>{config.label}</span>
        </div>
      </div>
    </button>
  );
}
