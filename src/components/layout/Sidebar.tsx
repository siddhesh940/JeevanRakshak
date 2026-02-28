// ==========================================
// Sidebar — Desktop Navigation (Production)
// ==========================================

import {
    Activity,
    AlertTriangle,
    BookOpen,
    ClipboardList,
    Heart,
    HeartPulse,
    Home,
    LogOut,
    Settings,
    Shield,
    User,
    X,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthContext } from "../../contexts/AuthContext";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navSections = [
  {
    title: "Main",
    items: [
      { path: "/", icon: Home, label: "Dashboard" },
      { path: "/emergencies", icon: BookOpen, label: "Emergency Guide" },
      { path: "/triage", icon: Activity, label: "Triage Assessment" },
    ],
  },
  {
    title: "Tools",
    items: [
      { path: "/cpr", icon: HeartPulse, label: "CPR Timer" },
      { path: "/sos", icon: AlertTriangle, label: "SOS Emergency" },
      { path: "/incidents", icon: ClipboardList, label: "Incident Reports" },
    ],
  },
  {
    title: "Account",
    items: [
      { path: "/profile", icon: User, label: "Profile" },
      { path: "/settings", icon: Settings, label: "Settings" },
    ],
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthContext();

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-50 w-[280px] 
          bg-[#0a0f1a]/95 backdrop-blur-xl border-r border-white/[0.06]
          flex flex-col transition-transform duration-300 ease-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.06] flex-shrink-0">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => handleNavigate("/")}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500 via-red-600 to-rose-700 flex items-center justify-center shadow-lg shadow-red-600/20">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-[15px] font-bold tracking-tight leading-none">
                <span className="text-gradient-brand">Jeevan</span>
                <span className="text-white">Rakshak</span>
              </h1>
              <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                Emergency Platform
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            title="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/[0.06] text-slate-500 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-thin">
          {navSections.map((section) => (
            <div key={section.title} className="mb-6">
              <p className="px-3 mb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-[0.15em]">
                {section.title}
              </p>
              <div className="space-y-0.5">
                {section.items.map(({ path, icon: Icon, label }) => {
                  const isActive =
                    location.pathname === path ||
                    (path !== "/" && location.pathname.startsWith(path));
                  const isSOS = path === "/sos";

                  return (
                    <button
                      key={path}
                      onClick={() => handleNavigate(path)}
                      className={`
                        w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium
                        transition-all duration-200 group relative
                        ${
                          isActive
                            ? "bg-indigo-500/[0.12] text-white border border-indigo-500/20"
                            : isSOS
                              ? "text-red-400 hover:bg-red-500/[0.08] hover:text-red-300 border border-transparent"
                              : "text-slate-400 hover:bg-white/[0.05] hover:text-white border border-transparent"
                        }
                      `}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-indigo-400" />
                      )}
                      <Icon
                        size={18}
                        strokeWidth={isActive ? 2.2 : 1.8}
                        className={
                          isSOS
                            ? "text-red-400"
                            : isActive
                              ? "text-indigo-400"
                              : "text-slate-500 group-hover:text-slate-300"
                        }
                      />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User section */}
        <div className="border-t border-white/[0.06] p-3 flex-shrink-0">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-3 p-2">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                {user.full_name?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {user.full_name || "User"}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {user.role || "user"}
                </p>
              </div>
              <button
                onClick={logout}
                className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-colors"
                title="Sign out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => handleNavigate("/login")}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-sm font-semibold text-indigo-400 hover:bg-indigo-500/15 transition-all"
            >
              <User size={16} />
              Sign In
            </button>
          )}

          {/* Version */}
          <div className="flex items-center justify-center gap-1.5 mt-3 pt-2">
            <Heart size={10} className="text-rose-500" />
            <span className="text-[10px] text-slate-600">
              JeevanRakshak Pro v2.0
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
