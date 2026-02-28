// ==========================================
// Triage Engine Component - Premium Decision Tree
// ==========================================

import { Activity, ArrowLeft, ChevronRight, Shield } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { getAllTriageRules } from "../../services/indexedDB";
import type {
    TriageAnswer,
    TriageResult as TriageResultType,
    TriageRule,
    TriageSession,
} from "../../types/triage";
import { Button } from "../ui/Button";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import { TriageQuestion } from "./TriageQuestion";
import { TriageResult } from "./TriageResult";

export function TriageEngine() {
  const [rules, setRules] = useState<TriageRule[]>([]);
  const [session, setSession] = useState<TriageSession | null>(null);
  const [currentRule, setCurrentRule] = useState<TriageRule | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load triage rules
  useEffect(() => {
    getAllTriageRules()
      .then((data) => {
        setRules(data);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  // Start a new triage session
  const startSession = useCallback(() => {
    const rootRule = rules.find((r) => !r.parent_rule_id);
    if (!rootRule) return;

    const newSession: TriageSession = {
      id: uuidv4(),
      started_at: new Date().toISOString(),
      answers: [],
      current_rule_id: rootRule.id,
    };

    setSession(newSession);
    setCurrentRule(rootRule);
  }, [rules]);

  // Handle answering a question
  const handleAnswer = useCallback(
    (optionValue: string) => {
      if (!currentRule || !session) return;

      const selectedOption = currentRule.options.find(
        (o) => o.value === optionValue,
      );
      if (!selectedOption) return;

      const answer: TriageAnswer = {
        rule_id: currentRule.id,
        question: currentRule.question,
        selected_option: selectedOption.label,
        timestamp: new Date().toISOString(),
      };

      const updatedAnswers = [...session.answers, answer];

      if (selectedOption.severity_outcome) {
        const result: TriageResultType = {
          severity: selectedOption.severity_outcome,
          recommendation:
            selectedOption.recommendation ||
            currentRule.recommendation ||
            "Seek medical advice.",
          suggested_category_id: currentRule.category_id || undefined,
          call_emergency:
            selectedOption.severity_outcome === "critical" ||
            selectedOption.severity_outcome === "high",
          timestamp: new Date().toISOString(),
        };

        setSession({
          ...session,
          answers: updatedAnswers,
          current_rule_id: currentRule.id,
          result,
        });
        setCurrentRule(null);
        return;
      }

      if (selectedOption.next_rule_id) {
        const nextRule = rules.find(
          (r) => r.id === selectedOption.next_rule_id,
        );
        if (nextRule) {
          setSession({
            ...session,
            answers: updatedAnswers,
            current_rule_id: nextRule.id,
          });
          setCurrentRule(nextRule);
        }
      }
    },
    [currentRule, session, rules],
  );

  // Go back one step
  const goBack = useCallback(() => {
    if (!session || session.answers.length === 0) {
      setSession(null);
      setCurrentRule(null);
      return;
    }

    const prevAnswers = session.answers.slice(0, -1);
    const lastAnswer = session.answers[session.answers.length - 1];
    const ruleToShow = rules.find((r) => r.id === lastAnswer.rule_id);

    if (ruleToShow) {
      setSession({
        ...session,
        answers: prevAnswers,
        current_rule_id: ruleToShow.id,
        result: undefined,
      });
      setCurrentRule(ruleToShow);
    } else {
      const prevRuleId =
        prevAnswers.length > 0
          ? prevAnswers[prevAnswers.length - 1].rule_id
          : rules.find((r) => !r.parent_rule_id)?.id;

      if (prevRuleId) {
        const prevRule = rules.find((r) => r.id === prevRuleId);
        if (prevRule) {
          setSession({
            ...session,
            answers: prevAnswers,
            current_rule_id: prevRule.id,
            result: undefined,
          });
          setCurrentRule(prevRule);
        }
      }
    }
  }, [session, rules]);

  // Restart
  const restart = useCallback(() => {
    setSession(null);
    setCurrentRule(null);
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center">
          <Activity size={28} className="text-amber-400 animate-pulse" />
        </div>
        <LoadingSpinner text="Loading triage engine..." />
      </div>
    );
  }

  if (rules.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-700/50 flex items-center justify-center mb-4">
          <Activity size={28} className="text-slate-500" />
        </div>
        <p className="font-semibold text-slate-300">Triage engine loading...</p>
        <p className="text-sm text-slate-500 mt-1">
          Emergency data is being prepared
        </p>
      </div>
    );
  }

  // Not started - Show intro screen
  if (!session) {
    return (
      <div className="space-y-8 text-center py-6 animate-slide-up">
        {/* Hero Icon */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 flex items-center justify-center border border-amber-500/20">
              <Activity size={44} className="text-amber-400" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/30">
              <Shield size={16} className="text-white" />
            </div>
          </div>
        </div>

        {/* Title & Description */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-white">
            Emergency Triage Assessment
          </h2>
          <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
            Answer a few quick questions about the situation. We'll determine
            the
            <span className="text-amber-400 font-medium">
              {" "}
              severity level
            </span>{" "}
            and give you
            <span className="text-blue-400 font-medium">
              {" "}
              immediate guidance
            </span>{" "}
            on what to do.
          </p>
        </div>

        {/* How it works */}
        <div className="space-y-3 text-left max-w-sm mx-auto">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            How it works
          </h3>
          {[
            {
              step: "1",
              text: "Answer questions about the patient's condition",
              color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
            },
            {
              step: "2",
              text: "Get severity level: Critical, High, Medium, or Low",
              color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
            },
            {
              step: "3",
              text: "Receive step-by-step instructions on what to do",
              color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
            },
          ].map(({ step, text, color }) => (
            <div
              key={step}
              className={`flex items-center gap-3 p-3 rounded-xl border ${color}`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${color}`}
              >
                {step}
              </div>
              <p className="text-xs text-slate-300 flex-1">{text}</p>
            </div>
          ))}
        </div>

        {/* Start Button */}
        <Button
          variant="primary"
          size="xl"
          onClick={startSession}
          className="!bg-gradient-to-r !from-amber-600 !to-orange-600 !shadow-lg !shadow-amber-600/20 hover:!from-amber-500 hover:!to-orange-500"
        >
          <Activity size={22} />
          Start Assessment
          <ChevronRight size={20} />
        </Button>
      </div>
    );
  }

  // Show result
  if (session.result) {
    return (
      <div className="animate-scale-in">
        <TriageResult result={session.result} onRestart={restart} />
      </div>
    );
  }

  // Show current question
  if (currentRule) {
    return (
      <div className="space-y-5 animate-slide-up">
        {/* Progress Bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <button
              onClick={goBack}
              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={16} />
              Back
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">
                Question {session.answers.length + 1}
              </span>
              <div className="flex gap-1">
                {session.answers.map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-amber-500" />
                ))}
                <div className="w-2 h-2 rounded-full bg-amber-500/40 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <TriageQuestion rule={currentRule} onAnswer={handleAnswer} />
      </div>
    );
  }

  return null;
}
