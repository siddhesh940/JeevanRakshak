// ==========================================
// Emergency Detail Component - Premium UI
// ==========================================

import {
    AlertTriangle,
    ArrowLeft,
    Ban,
    Phone,
    Shield,
    Siren,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSOSContext } from "../../contexts/SOSContext";
import {
    getSeverityColor,
    getSeverityLabel,
} from "../../services/emergencyDataService";
import type { EmergencyCategory } from "../../types/emergency";
import { StepByStep } from "./StepByStep";

const SEVERITY_BG: Record<string, string> = {
  critical: "from-red-600/20 to-red-900/5",
  high: "from-orange-600/20 to-orange-900/5",
  medium: "from-yellow-600/15 to-yellow-900/5",
  low: "from-green-600/15 to-green-900/5",
};

interface EmergencyDetailProps {
  category: EmergencyCategory;
}

export function EmergencyDetail({ category }: EmergencyDetailProps) {
  const navigate = useNavigate();
  const { activatesSOS, emergencyNumber } = useSOSContext();

  return (
    <div className="pb-24 animate-fade-in">
      {/* Hero Header */}
      <div
        className={`px-4 pt-4 pb-6 bg-gradient-to-b ${SEVERITY_BG[category.severity] || SEVERITY_BG.medium}`}
      >
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="p-2 rounded-xl glass border border-slate-700/30 text-slate-400 hover:text-white transition-all active:scale-90"
          >
            <ArrowLeft size={20} />
          </button>
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${getSeverityColor(
              category.severity,
            )}`}
          >
            {getSeverityLabel(category.severity)}
          </span>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl glass border border-slate-700/30 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">{category.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-white leading-tight">
              {category.name}
            </h1>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              {category.description}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-4 mt-4">
        {/* Quick Actions */}
        <div className="flex gap-2">
          <button
            onClick={activatesSOS}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-semibold text-sm shadow-lg shadow-red-600/20 transition-all active:scale-[0.98]"
          >
            <Siren size={16} />
            SOS Mode
          </button>
          <a
            href={`tel:${emergencyNumber}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl glass border border-emerald-500/20 text-emerald-400 font-semibold text-sm transition-all hover:bg-emerald-500/10 active:scale-[0.98]"
          >
            <Phone size={16} />
            Call {emergencyNumber}
          </a>
        </div>

        {/* Overview */}
        <div className="p-4 glass rounded-2xl border border-slate-700/30">
          <h2 className="font-semibold text-white mb-2 flex items-center gap-2">
            <Shield size={16} className="text-blue-400" />
            Overview
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {category.overview || category.description}
          </p>
        </div>

        {/* Signs & Symptoms */}
        {category.signs_and_symptoms.length > 0 && (
          <div className="p-4 glass rounded-2xl border border-slate-700/30">
            <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-blue-500/15 flex items-center justify-center text-xs">
                🔍
              </span>
              Signs & Symptoms
            </h2>
            <div className="space-y-2">
              {category.signs_and_symptoms.map((symptom, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <span className="w-5 h-5 rounded-full bg-rose-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  </span>
                  <span className="text-slate-300 leading-relaxed">
                    {symptom}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step-by-Step Guide */}
        <div>
          <h2 className="font-semibold text-white mb-3 flex items-center gap-2 px-1">
            <span className="w-5 h-5 rounded-md bg-indigo-500/15 flex items-center justify-center text-xs">
              📝
            </span>
            Step-by-Step Guide
          </h2>
          <StepByStep steps={category.steps} />
        </div>

        {/* What NOT to Do */}
        {category.what_not_to_do.length > 0 && (
          <div className="p-4 rounded-2xl bg-red-500/5 border border-red-500/20">
            <h2 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
              <Ban size={16} />
              What NOT to Do
            </h2>
            <div className="space-y-2">
              {category.what_not_to_do.map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <span className="w-5 h-5 rounded-full bg-red-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-400 text-xs font-bold">✗</span>
                  </span>
                  <span className="text-red-300/80 leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Escalation Triggers */}
        {category.escalation_triggers.length > 0 && (
          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
            <h2 className="font-semibold text-amber-400 mb-3 flex items-center gap-2">
              <AlertTriangle size={16} />
              Emergency Escalation
            </h2>
            <div className="space-y-2">
              {category.escalation_triggers.map((trigger, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-slate-900/50 border border-amber-500/10"
                >
                  <p className="text-sm text-amber-300 font-medium">
                    If: {trigger.condition}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                    <span className="text-amber-400">→</span> {trigger.action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
