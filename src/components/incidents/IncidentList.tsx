// ==========================================
// Incident List Component - Premium UI
// ==========================================

import { Clock, Cloud, CloudOff, Inbox, MapPin, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { getSeverityColor } from "../../services/emergencyDataService";
import { getAllIncidents } from "../../services/indexedDB";
import type { Incident } from "../../types/incident";
import { LoadingSpinner } from "../ui/LoadingSpinner";

export function IncidentList() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getAllIncidents().then((data) => {
      if (!active) return;
      data.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
      setIncidents(data);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleRefresh = async () => {
    setIsLoading(true);
    const data = await getAllIncidents();
    data.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
    setIncidents(data);
    setIsLoading(false);
  };

  if (isLoading) return <LoadingSpinner text="Loading incidents..." />;

  if (incidents.length === 0) {
    return (
      <div className="text-center py-14 animate-fade-in">
        <div className="w-14 h-14 rounded-2xl bg-slate-800/50 flex items-center justify-center mx-auto mb-4">
          <Inbox size={28} className="text-slate-600" />
        </div>
        <p className="font-semibold text-slate-400">No incidents reported</p>
        <p className="text-xs text-slate-600 mt-1">
          Reports you submit will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-fade-in stagger-children">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {incidents.length} Report{incidents.length !== 1 ? "s" : ""}
        </h3>
        <button
          onClick={handleRefresh}
          aria-label="Refresh"
          className="p-2 rounded-xl glass border border-slate-700/30 text-slate-500 hover:text-white transition-all active:scale-90"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {incidents.map((incident) => (
        <div
          key={incident.id}
          className="p-4 glass rounded-2xl border border-slate-700/30 space-y-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium line-clamp-2 leading-relaxed">
                {incident.description}
              </p>
              {incident.category_name && (
                <p className="text-xs text-slate-500 mt-1">
                  {incident.category_name}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getSeverityColor(
                  incident.severity,
                )}`}
              >
                {incident.severity.toUpperCase()}
              </span>
              {incident.synced ? (
                <Cloud size={14} className="text-emerald-400" />
              ) : (
                <CloudOff size={14} className="text-amber-400" />
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {new Date(incident.created_at).toLocaleString()}
            </span>
            {incident.location && (
              <span className="flex items-center gap-1">
                <MapPin size={11} />
                {incident.location.latitude.toFixed(2)},{" "}
                {incident.location.longitude.toFixed(2)}
              </span>
            )}
          </div>

          <span
            className={`inline-block px-2.5 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wider ${
              incident.status === "resolved"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                : incident.status === "in_progress"
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  : "bg-slate-700/30 text-slate-400 border border-slate-700/30"
            }`}
          >
            {incident.status.replace("_", " ")}
          </span>
        </div>
      ))}
    </div>
  );
}
