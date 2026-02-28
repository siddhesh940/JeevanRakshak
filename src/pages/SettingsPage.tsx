// ==========================================
// Settings Page — Ultra Premium v3
// ==========================================

import {
    Database,
    Download,
    Heart,
    Info,
    Loader2,
    RefreshCw,
    Settings,
    Trash2,
} from "lucide-react";
import { useState } from "react";
import { useOfflineContext } from "../contexts/OfflineContext";

export function SettingsPage() {
  const { isOnline, syncStatus, triggerSync } = useOfflineContext();
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = async () => {
    setIsSyncing(true);
    await triggerSync();
    setIsSyncing(false);
  };

  const handleClearCache = () => {
    if (confirm("Clear all cached data? App will reload.")) {
      if ("caches" in window) {
        caches.keys().then((names) => {
          names.forEach((name) => caches.delete(name));
        });
      }
      window.location.reload();
    }
  };

  return (
    <div className="p-4 pb-24 space-y-5 animate-fade-in relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 right-0 w-[300px] h-[200px] bg-violet-500/[0.05] rounded-full blur-[80px]" />
      </div>

      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-slate-500/15 rounded-xl blur-sm animate-breathe" />
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-slate-600/30 to-slate-700/20 border border-slate-600/20 flex items-center justify-center">
              <Settings size={22} className="text-slate-300" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white">Settings</h1>
            <p className="text-xs text-slate-500">Sync, cache & preferences</p>
          </div>
        </div>

        {/* Sync Status */}
        <div className="p-5 card-premium rounded-2xl mt-5">
          <h2 className="font-bold text-white mb-4 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-500/15 flex items-center justify-center">
              <Database size={14} className="text-blue-400" />
            </div>
            Data & Sync
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Status</span>
              <span
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg ${
                  isOnline
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${isOnline ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]" : "bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.6)]"}`}
                />
                {isOnline ? "Online" : "Offline"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Last Synced</span>
              <span className="text-slate-300 text-xs">
                {syncStatus.lastSynced
                  ? new Date(syncStatus.lastSynced).toLocaleString()
                  : "Never"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Pending Uploads</span>
              <span
                className={`font-semibold ${syncStatus.pendingUploads > 0 ? "text-amber-400" : "text-slate-300"}`}
              >
                {syncStatus.pendingUploads}
              </span>
            </div>
            {syncStatus.error && (
              <p className="text-xs text-red-400 p-2.5 bg-red-500/5 rounded-xl border border-red-500/10">
                {syncStatus.error}
              </p>
            )}
          </div>
          <button
            onClick={handleSync}
            disabled={!isOnline || isSyncing}
            className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl glass border border-slate-700/20 text-sm font-semibold text-white hover:bg-slate-700/50 hover:border-slate-600/30 hover:shadow-[0_0_20px_rgba(99,102,241,0.08)] transition-all active:scale-[0.98] disabled:opacity-40"
          >
            {isSyncing ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <RefreshCw size={16} />
            )}
            {isSyncing ? "Syncing..." : "Sync Now"}
          </button>
        </div>

        {/* Cache Management */}
        <div className="p-5 card-premium rounded-2xl mt-3">
          <h2 className="font-bold text-white mb-2 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-violet-500/15 flex items-center justify-center">
              <Download size={14} className="text-violet-400" />
            </div>
            Cache Management
          </h2>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed pl-[38px]">
            All emergency data is cached for offline use. Clear cache only if
            you experience issues.
          </p>
          <button
            onClick={handleClearCache}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/5 border border-red-500/15 text-sm font-semibold text-red-400 hover:bg-red-500/10 hover:border-red-500/25 hover:shadow-[0_0_20px_rgba(239,68,68,0.08)] transition-all active:scale-[0.98]"
          >
            <Trash2 size={16} />
            Clear Cache & Reload
          </button>
        </div>

        {/* About */}
        <div className="p-5 card-premium rounded-2xl mt-3">
          <h2 className="font-bold text-white mb-3 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-slate-500/15 flex items-center justify-center">
              <Info size={14} className="text-slate-400" />
            </div>
            About
          </h2>
          <div className="space-y-2 text-sm text-slate-400 pl-[38px]">
            <p className="font-semibold text-white text-base">
              JeevanRakshak Pro v1.0.0
            </p>
            <p className="text-xs text-slate-500">
              Offline-First Emergency Guidance PWA
            </p>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-600 mt-3 pt-3 border-t border-slate-800/50">
              <span>Built with</span>
              <Heart size={10} className="text-rose-500" />
              <span>React · Vite · Supabase · IndexedDB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
