// ==========================================
// SOS Page — Ultra Premium v3
// ==========================================

import { AlertTriangle, Phone, Shield, Siren, Zap } from "lucide-react";
import { useSOSContext } from "../contexts/SOSContext";

export function SOSPage() {
  const { activatesSOS, emergencyNumber } = useSOSContext();

  return (
    <div className="p-4 pb-24 space-y-6 animate-fade-in relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-red-500/[0.06] rounded-full blur-[100px] animate-mesh" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[200px] bg-rose-500/[0.04] rounded-full blur-[80px] animate-mesh-2" />
      </div>

      <div className="relative">
        {/* Hero Section */}
        <div className="text-center space-y-5 pt-4">
          {/* Animated pulsing SOS icon */}
          <div className="relative mx-auto w-28 h-28">
            <div className="absolute inset-0 rounded-full bg-red-500/15 animate-pulse-ring-strong" />
            <div className="absolute inset-0 rounded-full bg-red-500/10 animate-pulse-ring [animation-delay:0.7s]" />
            <div className="absolute inset-0 rounded-full bg-red-500/5 animate-pulse-ring [animation-delay:1.4s]" />
            <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-red-500 via-red-600 to-rose-700 flex items-center justify-center shadow-2xl shadow-red-600/40">
              <Siren size={48} className="text-white drop-shadow-lg" />
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-extrabold animate-text-glow">
              <span className="text-gradient-rose">Emergency SOS</span>
            </h1>
            <p className="text-sm text-slate-400 max-w-xs mx-auto leading-relaxed mt-2">
              Activate SOS mode for emergency situations. Visual alerts,
              vibration, and quick access to emergency calls.
            </p>
          </div>
        </div>

        {/* SOS Activate — Big dramatic button */}
        <div className="mt-8 relative">
          <div className="absolute inset-0 bg-red-600/15 rounded-2xl blur-xl animate-breathe" />
          <button
            onClick={activatesSOS}
            className="relative w-full flex items-center justify-center gap-3 py-6 rounded-2xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 text-white font-extrabold text-xl shadow-2xl shadow-red-600/40 hover:shadow-red-600/50 transition-all active:scale-[0.97] border border-red-500/30 animate-gradient"
          >
            <AlertTriangle size={28} className="drop-shadow-lg" />
            ACTIVATE SOS
          </button>
        </div>

        {/* Call Button */}
        <a
          href={`tel:${emergencyNumber}`}
          className="flex items-center justify-center gap-2 w-full py-4 mt-3 rounded-2xl glass border border-emerald-500/20 text-emerald-400 font-bold text-lg transition-all hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] active:scale-[0.98]"
        >
          <Phone size={22} />
          Call {emergencyNumber}
        </a>

        {/* Info Cards */}
        <div className="space-y-3 mt-6 stagger-children">
          <div className="p-5 card-premium rounded-2xl">
            <h3 className="font-bold text-white text-sm mb-4 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-red-500/15 flex items-center justify-center">
                <Zap size={14} className="text-red-400" />
              </div>
              What SOS Mode Does
            </h3>
            <div className="space-y-2.5">
              {[
                {
                  icon: "📺",
                  text: "Full-screen red emergency display",
                  color: "text-red-300",
                },
                {
                  icon: "📳",
                  text: "Vibration pattern (SOS Morse code)",
                  color: "text-amber-300",
                },
                {
                  icon: "🔊",
                  text: "Audio alert every 10 seconds",
                  color: "text-blue-300",
                },
                {
                  icon: "📞",
                  text: "Quick-dial emergency number",
                  color: "text-emerald-300",
                },
                {
                  icon: "📍",
                  text: "GPS location display",
                  color: "text-violet-300",
                },
                {
                  icon: "⏱️",
                  text: "Timer to track duration",
                  color: "text-slate-300",
                },
              ].map(({ icon, text, color }, i) => (
                <div key={i} className="flex items-center gap-3 text-[13px]">
                  <span className="text-base">{icon}</span>
                  <span className={color}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 card-premium rounded-2xl">
            <h3 className="font-bold text-white text-sm mb-4 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                <Shield size={14} className="text-emerald-400" />
              </div>
              Emergency Numbers
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  label: "Universal",
                  number: "112",
                  color: "border-red-500/20 hover:bg-red-500/5",
                },
                {
                  label: "Ambulance",
                  number: "108",
                  color: "border-emerald-500/20 hover:bg-emerald-500/5",
                },
                {
                  label: "Police",
                  number: "100",
                  color: "border-blue-500/20 hover:bg-blue-500/5",
                },
                {
                  label: "Fire",
                  number: "101",
                  color: "border-orange-500/20 hover:bg-orange-500/5",
                },
              ].map(({ label, number, color }) => (
                <a
                  key={number}
                  href={`tel:${number}`}
                  className={`flex items-center justify-between p-3.5 rounded-xl glass border ${color} transition-all active:scale-[0.97]`}
                >
                  <span className="text-xs text-slate-400 font-medium">
                    {label}
                  </span>
                  <span className="text-sm font-bold text-white">{number}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
