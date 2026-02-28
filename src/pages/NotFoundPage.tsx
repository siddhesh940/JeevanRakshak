// ==========================================
// 404 Not Found Page — Production
// ==========================================

import { ArrowLeft, Home, Search, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-5">
      <div className="max-w-md w-full text-center">
        {/* Background glow */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-indigo-500/[0.08] blur-[80px]" />
          </div>

          {/* 404 Number */}
          <div className="relative">
            <h1 className="text-[120px] sm:text-[150px] font-black leading-none text-gradient-brand select-none">
              404
            </h1>
          </div>
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
            <Search size={28} className="text-slate-500" />
          </div>
        </div>

        {/* Message */}
        <h2 className="text-2xl font-extrabold text-white mb-3">
          Page Not Found
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved. Don't
          worry — let's get you back on track.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.03] transition-all duration-300 active:scale-95"
          >
            <Home size={16} />
            Go to Dashboard
          </button>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-sm font-semibold hover:bg-white/[0.08] transition-all duration-300"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>

        {/* Brand footer */}
        <div className="mt-12 flex items-center justify-center gap-2 text-slate-600">
          <Shield size={14} className="text-red-400/50" />
          <span className="text-xs font-medium">JeevanRakshak Pro</span>
        </div>
      </div>
    </div>
  );
}
