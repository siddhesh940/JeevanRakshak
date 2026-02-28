// ==========================================
// Bottom Navigation — Clean Professional v5
// ==========================================

import { Activity, AlertTriangle, BookOpen, Home, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/emergencies", icon: BookOpen, label: "Guide" },
  { path: "/triage", icon: Activity, label: "Triage" },
  { path: "/sos", icon: AlertTriangle, label: "SOS" },
  { path: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass-strong pb-safe">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive =
            location.pathname === path ||
            (path !== "/" && location.pathname.startsWith(path));
          const isSOS = path === "/sos";

          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              aria-label={label}
              className={`
                flex flex-col items-center justify-center gap-0.5 px-3 py-1
                transition-all duration-200 relative
                ${
                  isSOS
                    ? "text-red-400"
                    : isActive
                      ? "text-white"
                      : "text-slate-500 hover:text-slate-300"
                }
              `}
            >
              {isSOS ? (
                <div className="relative -mt-4">
                  <div className="relative bg-gradient-to-b from-red-500 to-rose-600 p-3 rounded-full shadow-lg shadow-red-600/25 ring-4 ring-[#030712]">
                    <Icon size={20} className="text-white" />
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-400 rounded-full" />
                  )}
                </div>
              )}
              <span
                className={`text-[10px] font-medium ${isSOS ? "mt-0.5" : ""} ${
                  isActive && !isSOS ? "text-indigo-400" : ""
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
