// ==========================================
// Metronome Component - Premium Visual BPM Engine
// ==========================================

import { useCallback, useEffect, useRef, useState } from "react";
import { playCPRBeat } from "../../utils/audioUtils";
import { vibrateCPR } from "../../utils/vibrationUtils";

interface MetronomeProps {
  bpm: number;
  isRunning: boolean;
  onBeat?: (beatNumber: number) => void;
  enableVibration?: boolean;
}

export function Metronome({
  bpm,
  isRunning,
  onBeat,
  enableVibration = true,
}: MetronomeProps) {
  const [beatCount, setBeatCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const beatCountRef = useRef(0);

  const tick = useCallback(() => {
    beatCountRef.current += 1;
    const currentBeat = beatCountRef.current;
    const isAccent = currentBeat % 30 === 1;

    playCPRBeat(isAccent);
    if (enableVibration) vibrateCPR();

    setBeatCount(currentBeat);
    onBeat?.(currentBeat);
  }, [onBeat, enableVibration]);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const intervalMs = (60 / bpm) * 1000;
    intervalRef.current = setInterval(tick, intervalMs);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning, bpm, tick]);

  useEffect(() => {
    if (!isRunning) {
      beatCountRef.current = 0;
      const id = requestAnimationFrame(() => setBeatCount(0));
      return () => cancelAnimationFrame(id);
    }
  }, [isRunning]);

  const cyclePosition = beatCount % 30;
  const progress = cyclePosition / 30;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Beat indicator ring */}
      <div className="relative w-52 h-52">
        {/* Outer glow when running */}
        {isRunning && (
          <div className="absolute inset-0 rounded-full bg-rose-500/5 animate-pulse" />
        )}

        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Track circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(51,65,85,0.3)"
            strokeWidth="3"
          />
          {/* Progress arc */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#cprGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${progress * 283} 283`}
            className="transition-all duration-75"
          />
          {/* Gradient definition */}
          <defs>
            <linearGradient id="cprGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`text-5xl font-bold transition-transform duration-75 ${
              isRunning ? "text-white" : "text-slate-600"
            } ${beatCount % 2 === 0 && isRunning ? "scale-110" : "scale-100"}`}
          >
            {isRunning ? beatCount : "—"}
          </span>
          <span className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">
            compressions
          </span>
          {isRunning && (
            <span className="text-[10px] text-rose-400 mt-0.5">
              {cyclePosition}/30 this cycle
            </span>
          )}
        </div>
      </div>

      {/* Beat dots - cycle progress */}
      <div className="flex gap-[3px] flex-wrap justify-center max-w-[280px]">
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-75 ${
              i < cyclePosition
                ? "bg-rose-500 shadow-sm shadow-rose-500/50"
                : i === cyclePosition && isRunning
                  ? "bg-rose-400 scale-[1.8] shadow-md shadow-rose-400/60"
                  : "bg-slate-700/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
