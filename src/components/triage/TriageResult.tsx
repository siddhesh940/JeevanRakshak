// ==========================================
// Triage Result Component - Premium UI
// ==========================================

import {
    AlertTriangle,
    ArrowRight,
    CheckCircle,
    Phone,
    RefreshCw,
    Shield,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
    getSeverityColor,
    getSeverityLabel,
} from "../../services/emergencyDataService";
import type { TriageResult as TriageResultType } from "../../types/triage";
import { Button } from "../ui/Button";

interface TriageResultProps {
  result: TriageResultType;
  onRestart: () => void;
}

const SEVERITY_DETAILS = {
  critical: {
    bgGradient: "from-red-500/20 to-red-900/10",
    iconBg: "bg-red-500/20",
    ringColor: "ring-red-500/30",
    description: "This is a life-threatening emergency. Act immediately.",
  },
  high: {
    bgGradient: "from-orange-500/20 to-orange-900/10",
    iconBg: "bg-orange-500/20",
    ringColor: "ring-orange-500/30",
    description: "Urgent medical attention is needed soon.",
  },
  medium: {
    bgGradient: "from-amber-500/20 to-amber-900/10",
    iconBg: "bg-amber-500/20",
    ringColor: "ring-amber-500/30",
    description: "Monitor the situation and seek medical help if it worsens.",
  },
  low: {
    bgGradient: "from-emerald-500/20 to-emerald-900/10",
    iconBg: "bg-emerald-500/20",
    ringColor: "ring-emerald-500/30",
    description: "The situation is manageable with basic first aid.",
  },
};

export function TriageResult({ result, onRestart }: TriageResultProps) {
  const navigate = useNavigate();
  const details = SEVERITY_DETAILS[result.severity] || SEVERITY_DETAILS.medium;

  return (
    <div className="space-y-5 animate-scale-in">
      {/* Severity Hero */}
      <div
        className={`text-center py-8 rounded-3xl bg-gradient-to-b ${details.bgGradient} border border-slate-700/30`}
      >
        <div className="flex justify-center mb-4">
          {result.call_emergency ? (
            <div className="relative">
              <div
                className={`w-20 h-20 rounded-full ${details.iconBg} flex items-center justify-center ring-4 ${details.ringColor}`}
              >
                <AlertTriangle size={36} className="text-red-400" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-red-600 flex items-center justify-center shadow-lg animate-pulse">
                <Phone size={14} className="text-white" />
              </div>
            </div>
          ) : (
            <div
              className={`w-20 h-20 rounded-full ${details.iconBg} flex items-center justify-center ring-4 ${details.ringColor}`}
            >
              <CheckCircle size={36} className="text-emerald-400" />
            </div>
          )}
        </div>

        {/* Severity Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border ${getSeverityColor(
            result.severity,
          )}`}
        >
          <Shield size={14} />
          {getSeverityLabel(result.severity)}
        </div>

        <p className="text-xs text-slate-400 mt-3 max-w-xs mx-auto">
          {details.description}
        </p>
      </div>

      {/* Recommendation Card */}
      <div className="p-5 rounded-2xl glass border border-slate-700/30">
        <h3 className="font-bold text-white mb-3 flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-blue-500/15 flex items-center justify-center">
            <Shield size={12} className="text-blue-400" />
          </div>
          What To Do Now
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          {result.recommendation}
        </p>
      </div>

      {/* Call Emergency */}
      {result.call_emergency && (
        <a
          href="tel:112"
          className="flex items-center justify-center gap-3 w-full py-4 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold rounded-2xl text-lg shadow-xl shadow-red-600/30 transition-all active:scale-[0.98]"
        >
          <Phone size={22} />
          Call Emergency Now (112)
        </a>
      )}

      {/* Navigate to Category Guide */}
      {result.suggested_category_id && (
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={() =>
            navigate(`/emergencies/${result.suggested_category_id}`)
          }
          className="!bg-blue-600 hover:!bg-blue-500"
        >
          <ArrowRight size={18} />
          View Detailed Emergency Guide
        </Button>
      )}

      {/* Restart */}
      <button
        onClick={onRestart}
        className="flex items-center justify-center gap-2 w-full py-3 text-slate-400 hover:text-white text-sm transition-colors"
      >
        <RefreshCw size={16} />
        Start New Assessment
      </button>
    </div>
  );
}
