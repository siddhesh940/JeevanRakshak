// ==========================================
// Incident Report Page — Ultra Premium v3
// ==========================================

import { ClipboardList, History, PenLine } from "lucide-react";
import { useState } from "react";
import { IncidentForm } from "../components/incidents/IncidentForm";
import { IncidentList } from "../components/incidents/IncidentList";

export function IncidentReportPage() {
  const [tab, setTab] = useState<"report" | "history">("report");

  return (
    <div className="p-4 pb-24 space-y-5 animate-fade-in relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-10 w-[300px] h-[200px] bg-indigo-500/[0.05] rounded-full blur-[80px]" />
      </div>

      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/20 rounded-xl blur-sm animate-breathe" />
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/10 border border-indigo-500/20 flex items-center justify-center">
              <ClipboardList size={22} className="text-indigo-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white">
              Incident Reports
            </h1>
            <p className="text-xs text-slate-400">
              Log incidents & sync when online
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex glass rounded-2xl p-1.5 border border-slate-700/20 mt-5">
          {[
            { key: "report" as const, label: "New Report", icon: PenLine },
            { key: "history" as const, label: "History", icon: History },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                tab === key
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/25"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="animate-fade-in mt-5">
          {tab === "report" ? <IncidentForm /> : <IncidentList />}
        </div>
      </div>
    </div>
  );
}
