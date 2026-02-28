// ==========================================
// Step By Step Component - Premium UI
// ==========================================

import {
    AlertTriangle,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
    Circle,
    Clock,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { EmergencyStep } from "../../types/emergency";

interface StepByStepProps {
  steps: EmergencyStep[];
}

export function StepByStep({ steps }: StepByStepProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const toggleComplete = (index: number) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const progressRef = useRef<HTMLDivElement>(null);

  const progress =
    steps.length > 0
      ? Math.round((completedSteps.size / steps.length) * 100)
      : 0;

  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.width = `${progress}%`;
    }
  }, [progress]);

  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div className="p-3 glass rounded-2xl border border-slate-700/30">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-slate-500">Progress</span>
          <span className="text-white font-semibold">
            {completedSteps.size}/{steps.length} steps
          </span>
        </div>
        <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full transition-all duration-500"
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-2">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.has(index);
          const isCurrent = index === currentStep;

          return (
            <div
              key={step.order}
              onClick={() => setCurrentStep(index)}
              className={`
                rounded-2xl border p-4 transition-all duration-200 cursor-pointer
                ${
                  isCurrent
                    ? "border-indigo-500/40 bg-indigo-950/20 shadow-lg shadow-indigo-500/5"
                    : isCompleted
                      ? "border-emerald-500/20 bg-emerald-950/5"
                      : "border-slate-700/30 glass"
                }
              `}
            >
              <div className="flex gap-3">
                {/* Step indicator */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleComplete(index);
                  }}
                  aria-label={`Mark step ${index + 1} as ${isCompleted ? "incomplete" : "complete"}`}
                  className="mt-0.5 flex-shrink-0 transition-transform active:scale-90"
                >
                  {isCompleted ? (
                    <CheckCircle size={22} className="text-emerald-400" />
                  ) : (
                    <Circle
                      size={22}
                      className={
                        isCurrent ? "text-indigo-400" : "text-slate-700"
                      }
                    />
                  )}
                </button>

                {/* Step content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider ${
                        isCurrent ? "text-indigo-400" : "text-slate-600"
                      }`}
                    >
                      Step {index + 1}
                    </span>
                    {step.duration_seconds && (
                      <span className="flex items-center gap-1 text-[10px] text-slate-600">
                        <Clock size={10} />
                        {step.duration_seconds}s
                      </span>
                    )}
                  </div>
                  <h4
                    className={`font-semibold text-sm mt-1 leading-snug ${
                      isCompleted ? "text-slate-500 line-through" : "text-white"
                    }`}
                  >
                    {step.title}
                  </h4>
                  {isCurrent && (
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed animate-fade-in">
                      {step.description}
                    </p>
                  )}

                  {/* Warning */}
                  {step.warning && isCurrent && (
                    <div className="mt-2.5 flex items-start gap-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 animate-fade-in">
                      <AlertTriangle
                        size={14}
                        className="text-amber-400 flex-shrink-0 mt-0.5"
                      />
                      <p className="text-xs text-amber-300 leading-relaxed">
                        {step.warning}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        <button
          disabled={currentStep === 0}
          onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl glass border border-slate-700/30 text-sm font-semibold text-white hover:bg-slate-700/50 transition-all active:scale-[0.98] disabled:opacity-30"
        >
          <ChevronLeft size={16} />
          Previous
        </button>
        <button
          disabled={currentStep === steps.length - 1}
          onClick={() => {
            toggleComplete(currentStep);
            setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
          }}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.98] disabled:opacity-30"
        >
          Next Step
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
