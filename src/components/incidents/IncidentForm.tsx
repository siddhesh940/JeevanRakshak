// ==========================================
// Incident Form Component - Premium UI
// ==========================================

import { CheckCircle, Loader2, MapPin, Plus, Send, X } from "lucide-react";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { saveIncident } from "../../services/indexedDB";
import { registerBackgroundSync } from "../../services/syncService";
import type { SeverityLevel } from "../../types/emergency";
import type { Incident, IncidentFormData } from "../../types/incident";

interface IncidentFormProps {
  onSubmit?: (incident: Incident) => void;
  categoryId?: string;
  categoryName?: string;
}

const SEVERITY_OPTIONS: {
  value: SeverityLevel;
  label: string;
  emoji: string;
  color: string;
  activeColor: string;
}[] = [
  {
    value: "critical",
    label: "Critical",
    emoji: "🔴",
    color: "border-slate-700/50 text-slate-400",
    activeColor:
      "border-red-500/60 bg-red-500/10 text-red-400 ring-2 ring-red-500/20",
  },
  {
    value: "high",
    label: "High",
    emoji: "🟠",
    color: "border-slate-700/50 text-slate-400",
    activeColor:
      "border-orange-500/60 bg-orange-500/10 text-orange-400 ring-2 ring-orange-500/20",
  },
  {
    value: "medium",
    label: "Medium",
    emoji: "🟡",
    color: "border-slate-700/50 text-slate-400",
    activeColor:
      "border-yellow-500/60 bg-yellow-500/10 text-yellow-400 ring-2 ring-yellow-500/20",
  },
  {
    value: "low",
    label: "Low",
    emoji: "🟢",
    color: "border-slate-700/50 text-slate-400",
    activeColor:
      "border-green-500/60 bg-green-500/10 text-green-400 ring-2 ring-green-500/20",
  },
];

export function IncidentForm({
  onSubmit,
  categoryId,
  categoryName,
}: IncidentFormProps) {
  const [formData, setFormData] = useState<IncidentFormData>({
    category_id: categoryId,
    description: "",
    severity: "medium",
    actions_taken: [],
  });
  const [actionInput, setActionInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const getLocation = () => {
    if (!("geolocation" in navigator)) return;

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setFormData((prev) => ({
          ...prev,
          location: {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          },
        }));
        setIsGettingLocation(false);
      },
      () => setIsGettingLocation(false),
    );
  };

  const addAction = () => {
    if (!actionInput.trim()) return;
    setFormData((prev) => ({
      ...prev,
      actions_taken: [...prev.actions_taken, actionInput.trim()],
    }));
    setActionInput("");
  };

  const removeAction = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      actions_taken: prev.actions_taken.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async () => {
    if (!formData.description.trim()) return;

    setIsSubmitting(true);

    const incident: Incident = {
      id: uuidv4(),
      local_id: uuidv4(),
      category_id: formData.category_id,
      category_name: categoryName,
      description: formData.description,
      severity: formData.severity,
      status: "reported",
      actions_taken: formData.actions_taken,
      location: formData.location,
      synced: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    await saveIncident(incident);
    registerBackgroundSync();

    setIsSubmitting(false);
    setSubmitted(true);
    onSubmit?.(incident);
  };

  if (submitted) {
    return (
      <div className="text-center py-10 glass rounded-2xl border border-emerald-500/20 animate-scale-in">
        <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-emerald-400" />
        </div>
        <h3 className="text-lg font-bold text-white">Report Submitted</h3>
        <p className="text-sm text-slate-400 mt-1 px-6">
          Your incident report has been saved and will sync when online.
        </p>
        <button
          className="mt-5 px-5 py-2.5 rounded-xl glass border border-slate-700/30 text-sm font-semibold text-white hover:bg-slate-700/50 transition-all active:scale-[0.98]"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              description: "",
              severity: "medium",
              actions_taken: [],
              category_id: categoryId,
            });
          }}
        >
          Report Another Incident
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {categoryName && (
        <div className="px-4 py-3 glass rounded-2xl border border-indigo-500/20">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">
            Category
          </p>
          <p className="font-semibold text-white mt-0.5">{categoryName}</p>
        </div>
      )}

      {/* Description */}
      <div>
        <label className="block text-sm font-semibold text-slate-300 mb-2">
          What happened?
        </label>
        <textarea
          value={formData.description}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, description: e.target.value }))
          }
          placeholder="Describe the incident in detail..."
          rows={4}
          className="w-full px-4 py-3 glass rounded-2xl border border-slate-700/30 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 resize-none text-sm leading-relaxed transition-all"
        />
      </div>

      {/* Severity */}
      <div>
        <label className="block text-sm font-semibold text-slate-300 mb-2">
          Severity Level
        </label>
        <div className="grid grid-cols-2 gap-2">
          {SEVERITY_OPTIONS.map(
            ({ value, label, emoji, color, activeColor }) => (
              <button
                key={value}
                onClick={() =>
                  setFormData((prev) => ({ ...prev, severity: value }))
                }
                className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all active:scale-[0.97] ${
                  formData.severity === value ? activeColor : color
                }`}
              >
                <span>{emoji}</span>
                {label}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-semibold text-slate-300 mb-2">
          Location
        </label>
        {formData.location ? (
          <div className="flex items-center gap-3 px-4 py-3 glass rounded-2xl border border-emerald-500/20">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
              <MapPin size={16} className="text-emerald-400" />
            </div>
            <span className="text-sm text-slate-300 font-mono">
              {formData.location.latitude.toFixed(4)},{" "}
              {formData.location.longitude.toFixed(4)}
            </span>
          </div>
        ) : (
          <button
            onClick={getLocation}
            disabled={isGettingLocation}
            className="w-full flex items-center justify-center gap-2 py-3 glass rounded-2xl border border-slate-700/30 text-sm font-semibold text-slate-300 hover:bg-slate-700/50 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isGettingLocation ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <MapPin size={16} />
            )}
            {isGettingLocation ? "Getting Location..." : "Get Current Location"}
          </button>
        )}
      </div>

      {/* Actions Taken */}
      <div>
        <label className="block text-sm font-semibold text-slate-300 mb-2">
          Actions Taken
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={actionInput}
            onChange={(e) => setActionInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addAction()}
            placeholder="e.g., Applied pressure to wound"
            className="flex-1 px-4 py-2.5 glass rounded-xl border border-slate-700/30 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all"
          />
          <button
            onClick={addAction}
            className="px-3 py-2.5 rounded-xl glass border border-slate-700/30 text-slate-300 hover:bg-slate-700/50 transition-all active:scale-[0.95]"
            aria-label="Add action"
          >
            <Plus size={18} />
          </button>
        </div>
        {formData.actions_taken.length > 0 && (
          <div className="mt-2 space-y-1.5">
            {formData.actions_taken.map((action, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2 glass rounded-xl border border-slate-700/20"
              >
                <span className="w-5 h-5 rounded-full bg-indigo-500/15 flex items-center justify-center flex-shrink-0">
                  <span className="text-[10px] text-indigo-400 font-bold">
                    {i + 1}
                  </span>
                </span>
                <span className="text-xs text-slate-300 flex-1">{action}</span>
                <button
                  onClick={() => removeAction(i)}
                  aria-label="Remove action"
                  className="text-slate-500 hover:text-red-400 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={!formData.description.trim() || isSubmitting}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Saving...
          </>
        ) : (
          <>
            <Send size={18} /> Submit Report
          </>
        )}
      </button>
    </div>
  );
}
