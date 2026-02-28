// ==========================================
// Triage Question Component - Premium UI
// ==========================================

import { ChevronRight } from "lucide-react";
import type { TriageRule } from "../../types/triage";

interface TriageQuestionProps {
  rule: TriageRule;
  onAnswer: (optionValue: string) => void;
}

export function TriageQuestion({ rule, onAnswer }: TriageQuestionProps) {
  return (
    <div className="space-y-5">
      {/* Question Header */}
      <div className="text-center space-y-3 px-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full text-xs font-medium text-amber-400">
          {rule.title}
        </div>
        <h2 className="text-xl font-bold text-white leading-tight">
          {rule.question}
        </h2>
      </div>

      {/* Options */}
      <div className="space-y-2.5 stagger-children">
        {rule.options.map((option) => (
          <button
            key={option.value}
            onClick={() => onAnswer(option.value)}
            className="w-full flex items-center gap-4 p-4 rounded-2xl glass border border-slate-700/30 hover:border-slate-500/50 transition-all duration-200 active:scale-[0.98] group text-left"
          >
            {option.icon && (
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-700/50 flex items-center justify-center text-2xl">
                {option.icon}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white text-sm group-hover:text-blue-300 transition-colors">
                {option.label}
              </p>
              {option.severity_outcome && (
                <p className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-wider">
                  Leads to: {option.severity_outcome} severity
                </p>
              )}
            </div>
            <ChevronRight
              size={16}
              className="text-slate-600 flex-shrink-0 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
