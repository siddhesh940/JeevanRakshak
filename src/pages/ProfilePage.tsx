// ==========================================
// Profile Page — Ultra Premium v3
// ==========================================

import {
    AlertCircle,
    Crown,
    Heart,
    LogOut,
    Phone,
    Sparkles,
    User,
} from "lucide-react";
import { LoginForm } from "../components/auth/LoginForm";
import { useAuthContext } from "../contexts/AuthContext";

export function ProfilePage() {
  const { isAuthenticated, user, logout } = useAuthContext();

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div className="p-4 pb-24 space-y-5 animate-fade-in relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[250px] bg-indigo-500/[0.06] rounded-full blur-[100px]" />
      </div>

      <div className="relative">
        {/* Profile Header Card */}
        <div className="text-center space-y-4 pt-4 pb-6 card-premium rounded-2xl p-6">
          {/* Background accent */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-indigo-500/8 to-transparent rounded-t-2xl" />

          <div className="relative">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-md animate-breathe" />
              <div className="relative w-[88px] h-[88px] mx-auto rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-indigo-600/25">
                {user?.full_name?.[0]?.toUpperCase() || <User size={36} />}
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center ring-3 ring-[#030712] shadow-lg">
                <Crown size={12} className="text-white" />
              </div>
            </div>
          </div>

          <div className="relative">
            <h1 className="text-2xl font-extrabold text-white">
              {user?.full_name || "User"}
            </h1>
            <span className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider">
              <Sparkles size={10} />
              {user?.role || "user"}
            </span>
          </div>
        </div>

        {/* Info Cards */}
        <div className="space-y-2.5 stagger-children">
          <div className="flex items-center gap-3.5 p-4 card-premium rounded-2xl">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700/50 to-slate-800/30 flex items-center justify-center border border-slate-700/30">
              <Phone size={18} className="text-slate-400" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                Phone
              </p>
              <p className="text-sm text-white font-medium">
                {user?.phone || "Not set"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 card-premium rounded-2xl border-rose-500/10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500/15 to-pink-500/5 flex items-center justify-center border border-rose-500/15">
              <Heart size={18} className="text-rose-400" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                Blood Group
              </p>
              <p className="text-sm text-white font-medium">
                {user?.blood_group || "Not set"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 card-premium rounded-2xl border-amber-500/10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/15 to-orange-500/5 flex items-center justify-center border border-amber-500/15">
              <AlertCircle size={18} className="text-amber-400" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                Emergency Contact
              </p>
              <p className="text-sm text-white font-medium">
                {user?.emergency_contact_name || "Not set"}
                {user?.emergency_contact_phone &&
                  ` · ${user.emergency_contact_phone}`}
              </p>
            </div>
          </div>

          {user?.medical_conditions && user.medical_conditions.length > 0 && (
            <div className="p-4 card-premium rounded-2xl">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-2.5">
                Medical Conditions
              </p>
              <div className="flex flex-wrap gap-2">
                {user.medical_conditions.map((condition, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/15"
                  >
                    {condition}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-3.5 mt-3 rounded-2xl glass border border-slate-700/20 text-sm font-semibold text-slate-400 hover:text-red-400 hover:border-red-500/20 hover:bg-red-500/5 transition-all active:scale-[0.98]"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
