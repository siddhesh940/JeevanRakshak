// ==========================================
// Login Page — Ultra Premium v3
// ==========================================

import { Shield } from "lucide-react";
import { LoginForm } from "../components/auth/LoginForm";

export function LoginPage() {
  return (
    <div className="min-h-screen bg-mesh-gradient relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-indigo-500/[0.08] rounded-full blur-[100px] animate-mesh" />
        <div className="absolute top-1/2 -right-24 w-[350px] h-[350px] bg-rose-500/[0.06] rounded-full blur-[80px] animate-mesh-2" />
        <div className="absolute -bottom-20 left-1/3 w-[300px] h-[300px] bg-emerald-500/[0.05] rounded-full blur-[90px] animate-mesh" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Floating brand watermark */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-20 pointer-events-none">
        <Shield size={20} className="text-red-400" />
        <span className="text-sm font-bold text-slate-400">JeevanRakshak</span>
      </div>

      <div className="relative p-4 flex items-center justify-center min-h-screen">
        <div className="w-full animate-scale-in">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
