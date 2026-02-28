// ==========================================
// Emergency Guide Page — Ultra Premium v3
// ==========================================

import { BookOpen, Shield, Sparkles } from "lucide-react";
import { EmergencyList } from "../components/emergency/EmergencyList";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { useEmergencyList } from "../hooks/useEmergencyData";

export function EmergencyGuidePage() {
  const { categories, isLoading, error } = useEmergencyList();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500/20 rounded-2xl blur-md animate-breathe" />
          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/15 to-violet-500/10 border border-indigo-500/20 flex items-center justify-center">
            <BookOpen size={28} className="text-indigo-400 animate-pulse" />
          </div>
        </div>
        <LoadingSpinner text="Loading emergency guides..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16 px-6 animate-fade-in">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-red-500/10 flex items-center justify-center mb-4">
          <Shield size={28} className="text-red-400" />
        </div>
        <p className="text-white font-semibold text-lg">Error loading data</p>
        <p className="text-sm text-slate-400 mt-2 max-w-xs mx-auto">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-page-gradient min-h-screen pb-24 animate-fade-in relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-[350px] h-[350px] bg-indigo-500/[0.06] rounded-full blur-[80px] animate-mesh" />
        <div className="absolute top-1/2 -right-20 w-[250px] h-[250px] bg-violet-500/[0.04] rounded-full blur-[70px] animate-mesh-2" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* ── Hero Section ── */}
      <div className="relative overflow-hidden">
        <div className="relative px-5 pt-8 pb-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[11px] font-semibold uppercase tracking-wider animate-border-glow">
              <Sparkles size={12} />
              Expert Verified
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-white tracking-tight leading-tight mb-2">
            Emergency
            <span className="text-gradient-blue"> Guide</span>
          </h1>

          <p className="text-slate-400 text-[15px] leading-relaxed max-w-md">
            {categories.length} expert-reviewed procedures with step-by-step
            instructions, warning signs, and what NOT to do.
          </p>

          {/* Stats row */}
          <div className="flex items-center gap-3 mt-5 flex-wrap">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-emerald-500/15">
              <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
              <span className="text-xs font-semibold text-slate-300">
                {categories.length} Procedures
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-indigo-500/15">
              <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_6px_rgba(99,102,241,0.6)]" />
              <span className="text-xs font-semibold text-slate-300">
                10 Categories
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-amber-500/15">
              <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.6)]" />
              <span className="text-xs font-semibold text-slate-300">
                Offline Ready
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="section-divider mx-5 mb-4" />

      {/* ── Content ── */}
      <div className="relative px-4">
        <EmergencyList categories={categories} />
      </div>
    </div>
  );
}
