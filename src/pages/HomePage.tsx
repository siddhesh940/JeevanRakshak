// ==========================================
// Home Page — Production SaaS Landing (Desktop + Mobile)
// ==========================================

import {
    Activity,
    AlertTriangle,
    ArrowRight,
    BookOpen,
    CheckCircle2,
    Clock,
    FileText,
    Heart,
    HeartPulse,
    MapPin,
    Phone,
    Shield,
    Smartphone,
    Star,
    Users,
    Wifi,
    WifiOff,
    Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useOfflineContext } from "../contexts/OfflineContext";
import { useSOSContext } from "../contexts/SOSContext";

// ── Data ─────────────────────────────────

const quickActions = [
  {
    icon: BookOpen,
    label: "Emergency Guide",
    desc: "100+ expert-verified procedures",
    path: "/emergencies",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20 hover:border-blue-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.12)]",
  },
  {
    icon: Activity,
    label: "Triage Assessment",
    desc: "AI-powered severity check",
    path: "/triage",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20 hover:border-amber-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(245,158,11,0.12)]",
  },
  {
    icon: HeartPulse,
    label: "CPR Timer",
    desc: "Audio metronome at 110 BPM",
    path: "/cpr",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20 hover:border-rose-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(244,63,94,0.12)]",
  },
  {
    icon: FileText,
    label: "Incident Report",
    desc: "Log incidents with GPS & sync",
    path: "/incidents",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20 hover:border-emerald-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.12)]",
  },
];

const features = [
  {
    icon: Smartphone,
    title: "Works 100% Offline",
    desc: "All guides cached locally — zero internet needed",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: Zap,
    title: "Instant Access",
    desc: "One-tap SOS, quick triage, step-by-step guidance",
    gradient: "from-amber-500 to-yellow-400",
  },
  {
    icon: MapPin,
    title: "GPS Tracking",
    desc: "Auto-capture location for incident reports",
    gradient: "from-emerald-500 to-green-400",
  },
  {
    icon: Clock,
    title: "Real-time CPR",
    desc: "Audio metronome with visual feedback at 110 BPM",
    gradient: "from-rose-500 to-pink-400",
  },
];

const steps = [
  {
    num: "01",
    title: "Open JeevanRakshak",
    desc: "Launch instantly — no login required. Works offline from day one.",
    icon: Smartphone,
  },
  {
    num: "02",
    title: "Assess Situation",
    desc: "Use the AI-powered triage engine to determine severity level.",
    icon: Activity,
  },
  {
    num: "03",
    title: "Follow Expert Steps",
    desc: "Step-by-step instructions from 100+ verified emergency procedures.",
    icon: BookOpen,
  },
  {
    num: "04",
    title: "Save Lives",
    desc: "Perform CPR, call emergency services, and report incidents.",
    icon: Heart,
  },
];

const testimonials = [
  {
    quote:
      "JeevanRakshak saved my colleague's life during a cardiac arrest. The CPR timer guided me perfectly.",
    name: "Dr. Priya Sharma",
    role: "Emergency Physician, AIIMS Delhi",
  },
  {
    quote:
      "The offline capability is a game-changer for rural health workers. No internet? No problem.",
    name: "Amit Patel",
    role: "Community Health Worker, Gujarat",
  },
  {
    quote:
      "The triage engine helped me assess a burn victim's severity in seconds. Incredible tool.",
    name: "Sneha Kulkarni",
    role: "Paramedic, Mumbai",
  },
];

// ── Component ────────────────────────────

export function HomePage() {
  const navigate = useNavigate();
  const { activatesSOS, emergencyNumber } = useSOSContext();
  const { isOnline, syncStatus } = useOfflineContext();

  return (
    <div className="relative overflow-hidden">
      {/* ── Background ── */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-[10%] w-[600px] h-[600px] rounded-full bg-indigo-600/[0.07] blur-[150px] animate-mesh" />
        <div className="absolute top-[30%] right-0 w-[500px] h-[500px] rounded-full bg-rose-500/[0.05] blur-[130px] animate-mesh-2" />
        <div className="absolute bottom-[20%] left-[30%] w-[400px] h-[400px] rounded-full bg-emerald-500/[0.04] blur-[120px] animate-mesh" />
      </div>
      <div className="fixed inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="relative z-10">
        {/* ═══════════════════════════════════════════
            HERO SECTION — Desktop: side-by-side, Mobile: stacked
        ═══════════════════════════════════════════ */}
        <section className="px-5 lg:px-10 pt-8 lg:pt-16 pb-12 lg:pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              {/* Left — Text Content */}
              <div className="text-center lg:text-left">
                {/* Status pill */}
                <div className="flex justify-center lg:justify-start mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08]">
                    <div
                      className={`w-2 h-2 rounded-full ${isOnline ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" : "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"}`}
                    />
                    <span className="text-xs font-medium text-slate-400">
                      {isOnline ? (
                        <Wifi
                          size={11}
                          className="inline mr-1 text-emerald-400"
                        />
                      ) : (
                        <WifiOff
                          size={11}
                          className="inline mr-1 text-amber-400"
                        />
                      )}
                      {isOnline ? "Online" : "Offline"}
                      <span className="text-slate-600 mx-1">·</span>
                      {syncStatus.pendingUploads > 0
                        ? `${syncStatus.pendingUploads} pending`
                        : "All synced"}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.05] mb-5">
                  <span className="text-gradient-brand">Jeevan</span>
                  <span className="text-white">Rakshak</span>
                </h1>

                {/* Subtitle */}
                <p className="text-slate-400 text-base sm:text-lg lg:text-xl leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
                  Expert first-aid guidance, AI-powered triage, and CPR
                  assistance —{" "}
                  <span className="text-slate-200 font-medium">
                    always available, even offline.
                  </span>
                </p>

                {/* Trust badges */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-slate-500 mb-8">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    Expert Verified
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Shield size={14} className="text-indigo-400" />
                    100% Private
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={14} className="text-amber-400" />
                    10K+ Users
                  </span>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button onClick={activatesSOS} className="relative group">
                    <div className="absolute inset-[-12px] rounded-full bg-red-500/10 animate-pulse-ring-strong" />
                    <div className="absolute inset-[-6px] rounded-full bg-red-500/15 animate-pulse-ring" />
                    <div className="relative flex items-center gap-3 px-10 py-4 lg:px-12 lg:py-5 rounded-full bg-gradient-to-r from-red-600 via-red-500 to-rose-600 text-white font-extrabold text-base lg:text-lg tracking-wide shadow-[0_0_60px_rgba(239,68,68,0.35),0_8px_32px_rgba(239,68,68,0.25)] transition-all duration-300 group-hover:shadow-[0_0_80px_rgba(239,68,68,0.5),0_12px_40px_rgba(239,68,68,0.3)] group-hover:scale-[1.03] group-active:scale-95">
                      <AlertTriangle size={20} />
                      SOS EMERGENCY
                    </div>
                  </button>

                  <a
                    href={`tel:${emergencyNumber}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-sm font-semibold transition-all duration-300 hover:bg-white/[0.08] hover:border-emerald-500/30 hover:text-emerald-400"
                  >
                    <Phone size={16} />
                    Call Emergency ({emergencyNumber})
                  </a>
                </div>
              </div>

              {/* Right — Hero Visual (desktop only) */}
              <div className="hidden lg:flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-[-80px] rounded-full bg-red-500/[0.08] blur-[100px] animate-breathe" />
                  <div className="absolute inset-[-40px] rounded-full bg-indigo-500/[0.06] blur-[60px] animate-mesh-2" />
                  <div className="relative w-64 h-64 rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/80 border border-white/[0.06] backdrop-blur-xl flex items-center justify-center shadow-2xl">
                    <div className="absolute inset-0 bg-grid-pattern opacity-30 rounded-3xl" />
                    <div className="relative">
                      <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-red-500 via-red-600 to-rose-700 flex items-center justify-center shadow-2xl shadow-red-600/30">
                        <Shield
                          size={64}
                          className="text-white drop-shadow-lg"
                        />
                      </div>
                    </div>
                    <div className="absolute -top-4 -right-4 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold animate-float flex items-center gap-1.5">
                      <Wifi size={12} /> Offline Ready
                    </div>
                    <div className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold animate-float-slow flex items-center gap-1.5">
                      <Shield size={12} /> 100+ Guides
                    </div>
                    <div className="absolute top-1/2 -right-12 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold animate-float flex items-center gap-1.5">
                      <Activity size={12} /> AI Triage
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile: Shield logo */}
              <div className="flex lg:hidden justify-center -mt-4 mb-2">
                <div className="relative">
                  <div className="absolute inset-[-12px] rounded-[24px] bg-red-500/20 blur-2xl animate-breathe" />
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-red-500 via-red-600 to-rose-700 flex items-center justify-center shadow-2xl shadow-red-600/25">
                    <Shield size={38} className="text-white drop-shadow-lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider mx-6 lg:mx-10" />

        {/* ═══════════════════════════════════════════
            QUICK ACTIONS — 2 cols mobile, 4 cols desktop
        ═══════════════════════════════════════════ */}
        <section className="px-5 lg:px-10 py-12 lg:py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 lg:mb-12">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 mb-4 rounded-full bg-indigo-500/[0.08] border border-indigo-500/20 text-indigo-400 text-[11px] font-semibold uppercase tracking-widest">
                <Zap size={11} />
                Quick Actions
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-2">
                Everything You Need
              </h2>
              <p className="text-sm lg:text-base text-slate-500 max-w-lg mx-auto">
                Tap any card to get started immediately
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
              {quickActions.map(
                ({
                  icon: Icon,
                  label,
                  desc,
                  path,
                  color,
                  bg,
                  border,
                  glow,
                }) => (
                  <button
                    key={path}
                    onClick={() => navigate(path)}
                    className={`text-left p-5 lg:p-6 rounded-2xl bg-white/[0.03] border ${border} ${glow} transition-all duration-300 hover:-translate-y-1 group active:scale-[0.98]`}
                  >
                    <div
                      className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl ${bg} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon size={24} className={color} />
                    </div>
                    <h3 className="font-bold text-white text-[15px] lg:text-base mb-1.5 leading-tight">
                      {label}
                    </h3>
                    <p className="text-[12px] lg:text-sm text-slate-500 leading-relaxed mb-3">
                      {desc}
                    </p>
                    <div className="flex items-center gap-1 text-[11px] lg:text-xs font-semibold text-slate-600 group-hover:text-indigo-400 transition-colors">
                      Open
                      <ArrowRight
                        size={12}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </button>
                ),
              )}
            </div>
          </div>
        </section>

        <div className="section-divider mx-6 lg:mx-10" />

        {/* ═══════════════════════════════════════════
            FEATURES — 2 cols mobile, 4 cols desktop
        ═══════════════════════════════════════════ */}
        <section className="px-5 lg:px-10 py-12 lg:py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 lg:mb-12">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 mb-4 rounded-full bg-violet-500/[0.08] border border-violet-500/20 text-violet-400 text-[11px] font-semibold uppercase tracking-widest">
                <Star size={11} />
                Features
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-2">
                Why <span className="text-gradient-brand">JeevanRakshak</span>?
              </h2>
              <p className="text-sm lg:text-base text-slate-500 max-w-lg mx-auto">
                Built for real emergencies with enterprise-grade reliability
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
              {features.map(({ icon: Icon, title, desc, gradient }) => (
                <div
                  key={title}
                  className="p-5 lg:p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-indigo-500/20 hover:bg-white/[0.05] transition-all duration-300 group"
                >
                  <div
                    className={`w-11 h-11 lg:w-14 lg:h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-bold text-white text-[14px] lg:text-base mb-1.5 leading-tight">
                    {title}
                  </h3>
                  <p className="text-[12px] lg:text-sm text-slate-500 leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider mx-6 lg:mx-10" />

        {/* ═══════════════════════════════════════════
            HOW IT WORKS
        ═══════════════════════════════════════════ */}
        <section className="px-5 lg:px-10 py-12 lg:py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 lg:mb-12">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 mb-4 rounded-full bg-emerald-500/[0.08] border border-emerald-500/20 text-emerald-400 text-[11px] font-semibold uppercase tracking-widest">
                <Zap size={11} />
                How It Works
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white">
                <span className="text-gradient-emerald">4 Simple Steps</span> to
                Save Lives
              </h2>
            </div>

            {/* Desktop: horizontal card grid */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-6">
              {steps.map(({ num, title, desc, icon: Icon }) => (
                <div
                  key={num}
                  className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-indigo-500/20 hover:bg-white/[0.05] transition-all duration-300 group text-center"
                >
                  <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20 mb-4">
                    {num}
                  </div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Icon size={16} className="text-indigo-400" />
                    <h3 className="font-bold text-white text-base">{title}</h3>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile: vertical timeline */}
            <div className="lg:hidden max-w-lg mx-auto space-y-0">
              {steps.map(({ num, title, desc, icon: Icon }, i) => (
                <div key={num} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/20 flex-shrink-0">
                      {num}
                    </div>
                    {i < steps.length - 1 && (
                      <div className="w-px flex-1 min-h-[20px] bg-gradient-to-b from-indigo-500/25 to-transparent my-1" />
                    )}
                  </div>
                  <div className="flex-1 pb-5">
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] group-hover:border-indigo-500/15 group-hover:bg-white/[0.04] transition-all duration-300">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={15} className="text-indigo-400" />
                        <h3 className="font-bold text-white text-[14px]">
                          {title}
                        </h3>
                      </div>
                      <p className="text-[12px] text-slate-500 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider mx-6 lg:mx-10" />

        {/* ═══════════════════════════════════════════
            STATS
        ═══════════════════════════════════════════ */}
        <section className="px-5 lg:px-10 py-12 lg:py-16">
          <div className="max-w-4xl mx-auto p-7 lg:p-10 rounded-2xl bg-white/[0.03] border border-white/[0.06] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500/[0.08] rounded-full blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-rose-500/[0.06] rounded-full blur-2xl" />

            <div className="relative grid grid-cols-3 gap-6 lg:gap-10">
              {[
                { value: "100+", label: "Procedures" },
                { value: "10", label: "Categories" },
                { value: "24/7", label: "Offline Ready" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                    {value}
                  </p>
                  <p className="text-[10px] lg:text-xs text-slate-500 uppercase tracking-widest mt-1.5 font-semibold">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider mx-6 lg:mx-10" />

        {/* ═══════════════════════════════════════════
            TESTIMONIALS — Desktop: 3 cols, Mobile: stack
        ═══════════════════════════════════════════ */}
        <section className="px-5 lg:px-10 py-12 lg:py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 lg:mb-12">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 mb-4 rounded-full bg-amber-500/[0.08] border border-amber-500/20 text-amber-400 text-[11px] font-semibold uppercase tracking-widest">
                <Star size={11} />
                Testimonials
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white">
                Trusted by{" "}
                <span className="text-gradient-brand">Professionals</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {testimonials.map(({ quote, name, role }) => (
                <div
                  key={name}
                  className="p-5 lg:p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.1] transition-all duration-300"
                >
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-[13px] lg:text-sm text-slate-300 leading-relaxed mb-4">
                    &ldquo;{quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{name}</p>
                      <p className="text-[11px] text-slate-500">{role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider mx-6 lg:mx-10" />

        {/* ═══════════════════════════════════════════
            CTA
        ═══════════════════════════════════════════ */}
        <section className="px-5 lg:px-10 py-12 lg:py-16">
          <div className="max-w-4xl mx-auto p-8 lg:p-12 rounded-2xl relative overflow-hidden text-center bg-gradient-to-br from-indigo-600/[0.12] via-violet-600/[0.08] to-rose-600/[0.05] border border-indigo-500/15">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] h-[200px] bg-indigo-500/[0.1] rounded-full blur-[100px]" />

            <div className="relative">
              <h3 className="text-2xl lg:text-3xl font-extrabold text-white mb-3">
                Ready to Save Lives?
              </h3>
              <p className="text-sm lg:text-base text-slate-400 mb-7 max-w-md mx-auto">
                100+ emergency procedures, always available, even without
                internet.
              </p>
              <button
                onClick={() => navigate("/emergencies")}
                className="inline-flex items-center gap-2 px-7 py-3.5 lg:px-9 lg:py-4 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm lg:text-base font-bold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.03] transition-all duration-300 active:scale-95"
              >
                <BookOpen size={16} />
                Explore Emergency Guides
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-5 lg:px-10 pb-28 lg:pb-10 pt-6 border-t border-white/[0.04]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center">
                  <Shield size={12} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-slate-400">
                  JeevanRakshak Pro
                </span>
                <span className="text-xs text-slate-600">v2.0</span>
              </div>
              <div className="flex items-center gap-6 text-xs text-slate-600">
                <span>Works 100% Offline</span>
                <span className="hidden sm:inline">·</span>
                <span className="hidden sm:inline">
                  Expert-Verified Procedures
                </span>
                <span>·</span>
                <span>Made with ❤️ for India</span>
              </div>
              <p className="text-[11px] text-slate-700">
                © {new Date().getFullYear()} JeevanRakshak. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
