// ==========================================
// CPR Timer Component - Premium UI
// ==========================================

import {
    HeartPulse,
    Info,
    Minus,
    Phone,
    Play,
    Plus,
    RotateCcw,
    Square,
    Timer,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { resumeAudio } from "../../utils/audioUtils";
import { Button } from "../ui/Button";
import { Metronome } from "./Metronome";

const DEFAULT_BPM = 110;
const MIN_BPM = 100;
const MAX_BPM = 120;
const CYCLE_COMPRESSIONS = 30;
const CYCLE_BREATHS = 2;

type CPRPhase = "idle" | "compressions" | "breaths" | "paused";

export function CPRTimer() {
  const [bpm, setBpm] = useState(DEFAULT_BPM);
  const [phase, setPhase] = useState<CPRPhase>("idle");
  const [totalCompressions, setTotalCompressions] = useState(0);
  const [totalCycles, setTotalCycles] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [breathCountdown, setBreathCountdown] = useState(0);

  // Elapsed timer
  useEffect(() => {
    if (phase === "idle") return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  // Breath countdown
  useEffect(() => {
    if (phase !== "breaths") return;
    const bc = CYCLE_BREATHS;
    queueMicrotask(() => setBreathCountdown(bc));
    const interval = setInterval(() => {
      setBreathCountdown((prev) => {
        if (prev <= 1) {
          setPhase("compressions");
          return 0;
        }
        return prev - 1;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [phase]);

  const handleBeat = useCallback((beatNumber: number) => {
    setTotalCompressions(beatNumber);
    if (beatNumber > 0 && beatNumber % CYCLE_COMPRESSIONS === 0) {
      setTotalCycles((prev) => prev + 1);
      setPhase("breaths");
    }
  }, []);

  const start = async () => {
    await resumeAudio();
    setPhase("compressions");
  };

  const stop = () => {
    setPhase("idle");
    setTotalCompressions(0);
    setTotalCycles(0);
    setElapsedSeconds(0);
    setBreathCountdown(0);
  };

  const pause = () => {
    setPhase((prev) => (prev === "paused" ? "compressions" : "paused"));
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="p-4 pb-24 space-y-5 animate-fade-in relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 right-0 w-[300px] h-[200px] bg-rose-500/[0.06] rounded-full blur-[80px] animate-mesh" />
      </div>

      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-rose-500/20 rounded-xl blur-sm animate-breathe" />
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-rose-500/20 to-pink-500/10 border border-rose-500/20 flex items-center justify-center">
              <HeartPulse size={22} className="text-rose-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white">CPR Timer</h1>
            <p className="text-xs text-slate-400">
              30 compressions : 2 rescue breaths
            </p>
          </div>
        </div>

        {/* Call Emergency Banner */}
        <a
          href="tel:112"
          className="flex items-center justify-center gap-2 w-full py-3 glass rounded-2xl border border-emerald-500/20 text-emerald-400 font-semibold text-sm transition-all hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] active:scale-[0.98]"
        >
          <Phone size={16} />
          Call 112 / Emergency Services First
        </a>

        {/* Phase Indicator - Breaths */}
        {phase === "breaths" && (
          <div className="text-center py-6 rounded-2xl bg-gradient-to-b from-blue-500/20 to-blue-900/10 border border-blue-500/30 animate-pulse">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-500/20 flex items-center justify-center mb-3">
              <span className="text-3xl">💨</span>
            </div>
            <p className="text-lg font-bold text-blue-400 uppercase tracking-wide">
              Give Rescue Breaths
            </p>
            <p className="text-4xl font-bold text-white mt-2">
              {breathCountdown}
            </p>
            <p className="text-xs text-blue-300 mt-1">breaths remaining</p>
          </div>
        )}

        {/* Phase Status */}
        {(phase === "compressions" || phase === "paused") && (
          <div
            className={`text-center py-2 rounded-xl text-xs font-semibold uppercase tracking-widest ${
              phase === "paused"
                ? "text-amber-400 bg-amber-500/10 border border-amber-500/20"
                : "text-rose-400 bg-rose-500/10 border border-rose-500/20"
            }`}
          >
            {phase === "paused" ? "⏸ Paused" : "🫀 Push Hard & Fast"}
          </div>
        )}

        {/* Metronome Visual */}
        <Metronome
          bpm={bpm}
          isRunning={phase === "compressions"}
          onBeat={handleBeat}
        />

        {/* BPM Control */}
        <div className="flex items-center justify-between p-4 card-premium rounded-2xl">
          <button
            onClick={() => setBpm((prev) => Math.max(MIN_BPM, prev - 5))}
            disabled={phase === "compressions"}
            aria-label="Decrease BPM"
            className="w-11 h-11 rounded-xl bg-slate-700/40 hover:bg-slate-600/40 border border-slate-600/20 flex items-center justify-center disabled:opacity-30 transition-all active:scale-90"
          >
            <Minus size={18} className="text-slate-300" />
          </button>
          <div className="text-center">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
              Target Rate
            </span>
            <p className="text-3xl font-extrabold text-white">
              {bpm}{" "}
              <span className="text-sm text-slate-500 font-medium">BPM</span>
            </p>
            <span className="text-[10px] text-slate-500">
              100–120 recommended
            </span>
          </div>
          <button
            onClick={() => setBpm((prev) => Math.min(MAX_BPM, prev + 5))}
            disabled={phase === "compressions"}
            aria-label="Increase BPM"
            className="w-11 h-11 rounded-xl bg-slate-700/40 hover:bg-slate-600/40 border border-slate-600/20 flex items-center justify-center disabled:opacity-30 transition-all active:scale-90"
          >
            <Plus size={18} className="text-slate-300" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="text-center p-3.5 card-premium rounded-2xl">
            <div className="w-8 h-8 mx-auto rounded-lg bg-slate-700/30 flex items-center justify-center mb-1.5">
              <Timer size={14} className="text-slate-400" />
            </div>
            <p className="text-[10px] text-slate-500 font-semibold uppercase">
              Time
            </p>
            <p className="text-lg font-bold text-white font-mono">
              {formatTime(elapsedSeconds)}
            </p>
          </div>
          <div className="text-center p-3.5 card-premium rounded-2xl border-rose-500/10">
            <div className="w-8 h-8 mx-auto rounded-lg bg-rose-500/10 flex items-center justify-center mb-1.5">
              <HeartPulse size={14} className="text-rose-400" />
            </div>
            <p className="text-[10px] text-slate-500 font-semibold uppercase">
              Compressions
            </p>
            <p className="text-lg font-bold text-rose-400">
              {totalCompressions}
            </p>
          </div>
          <div className="text-center p-3.5 card-premium rounded-2xl border-blue-500/10">
            <div className="w-8 h-8 mx-auto rounded-lg bg-blue-500/10 flex items-center justify-center mb-1.5">
              <RotateCcw size={14} className="text-blue-400" />
            </div>
            <p className="text-[10px] text-slate-500 font-semibold uppercase">
              Cycles
            </p>
            <p className="text-lg font-bold text-blue-400">{totalCycles}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-3">
          {phase === "idle" ? (
            <Button
              variant="primary"
              size="xl"
              fullWidth
              onClick={start}
              className="!bg-gradient-to-r !from-rose-600 !to-red-600 !shadow-lg !shadow-rose-600/25"
            >
              <Play size={22} />
              Start CPR
            </Button>
          ) : (
            <>
              <button
                onClick={pause}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl glass border border-slate-700/20 text-sm font-semibold text-white hover:bg-slate-700/40 hover:shadow-[0_0_20px_rgba(99,102,241,0.06)] transition-all active:scale-[0.98]"
              >
                {phase === "paused" ? (
                  <>
                    <Play size={18} className="text-emerald-400" /> Resume
                  </>
                ) : (
                  <>
                    <Square size={16} className="text-amber-400" /> Pause
                  </>
                )}
              </button>
              <button
                onClick={stop}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-sm font-semibold text-red-400 hover:bg-red-500/20 transition-all active:scale-[0.98]"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </>
          )}
        </div>

        {/* CPR Quick Guide */}
        <div className="p-5 card-premium rounded-2xl">
          <h3 className="font-bold text-white mb-3 flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-500/15 flex items-center justify-center">
              <Info size={14} className="text-blue-400" />
            </div>
            Quick CPR Guide
          </h3>
          <div className="space-y-2.5">
            {[
              { icon: "🫸", text: "Place heel of hand on center of chest" },
              {
                icon: "💪",
                text: "Push hard, push fast (at least 2 inches deep)",
              },
              {
                icon: "⬆️",
                text: "Allow full chest recoil between compressions",
              },
              { icon: "⏱️", text: "Minimize interruptions" },
              { icon: "🔄", text: "30 compressions → 2 breaths → repeat" },
              {
                icon: "🚑",
                text: "Continue until help arrives or AED is available",
              },
            ].map(({ icon, text }, i) => (
              <div key={i} className="flex items-start gap-3 text-[13px]">
                <span className="text-base flex-shrink-0">{icon}</span>
                <span className="text-slate-300 leading-relaxed">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
