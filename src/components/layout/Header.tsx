// ==========================================
// Header — Production-Ready (Desktop + Mobile)
// ==========================================

import {
  Bell,
  Github,
  Menu,
  Shield,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useOfflineStatus } from "../../hooks/useOfflineStatus";

interface HeaderProps {
  onMenuToggle?: () => void;
  title?: string;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { isOnline } = useOfflineStatus();

  return (
    <header className="sticky top-0 z-30 glass-strong">
      <div className="flex items-center justify-between px-4 lg:px-6 h-14">
        {/* Left: Menu (mobile only) + Brand on mobile */}
        <div className="flex items-center gap-2">
          <button
            onClick={onMenuToggle}
            aria-label="Toggle menu"
            className="lg:hidden p-2 -ml-2 rounded-xl hover:bg-white/[0.06] text-slate-400 hover:text-white transition-all duration-200 active:scale-90"
          >
            <Menu size={20} />
          </button>

          {/* Brand — only visible on mobile (sidebar has brand on desktop) */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-lg shadow-red-600/20">
              <Shield size={14} className="text-white" />
            </div>
            <h1 className="text-[15px] font-bold tracking-tight">
              <span className="text-gradient-brand">Jeevan</span>
              <span className="text-white">Rakshak</span>
            </h1>
          </div>

          {/* Desktop breadcrumb placeholder */}
          <div className="hidden lg:block">
            <p className="text-sm text-slate-400 font-medium">
              Emergency Response Platform
            </p>
          </div>
        </div>

        {/* Right: Status & Actions */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Online Status */}
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
              isOnline
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15"
                : "bg-amber-500/10 text-amber-400 border border-amber-500/15"
            }`}
          >
            {isOnline ? <Wifi size={11} /> : <WifiOff size={11} />}
            <span className="hidden sm:inline">
              {isOnline ? "Online" : "Offline"}
            </span>
          </div>

          {/* GitHub link — desktop only */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex p-2 rounded-xl hover:bg-white/[0.06] text-slate-400 hover:text-white transition-all duration-200"
            title="View on GitHub"
          >
            <Github size={17} />
          </a>

          {/* Notifications */}
          <button
            aria-label="Notifications"
            className="p-2 rounded-xl hover:bg-white/[0.06] text-slate-400 hover:text-white transition-all duration-200 active:scale-90 relative"
          >
            <Bell size={17} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-[#030712]" />
          </button>
        </div>
      </div>
    </header>
  );
}
