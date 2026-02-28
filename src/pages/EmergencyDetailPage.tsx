// ==========================================
// Emergency Detail Page - Premium UI
// ==========================================

import { AlertCircle, Search } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { EmergencyDetail } from "../components/emergency/EmergencyDetail";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { useEmergencyDetail } from "../hooks/useEmergencyData";

export function EmergencyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { category, isLoading, error } = useEmergencyDetail(id);
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] animate-fade-in">
        <LoadingSpinner text="Loading emergency guide..." />
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="text-center py-16 px-6 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-slate-800/50 flex items-center justify-center mx-auto mb-4">
          {error ? (
            <AlertCircle size={28} className="text-red-400" />
          ) : (
            <Search size={28} className="text-slate-600" />
          )}
        </div>
        <p className="text-white font-semibold text-lg">Emergency not found</p>
        <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto">
          {error || "This emergency guide may not be available offline."}
        </p>
        <button
          onClick={() => navigate("/emergencies")}
          className="mt-5 px-5 py-2.5 rounded-xl glass border border-slate-700/30 text-sm font-semibold text-white hover:bg-slate-700/50 transition-all active:scale-[0.98]"
        >
          Browse All Emergencies
        </button>
      </div>
    );
  }

  return <EmergencyDetail category={category} />;
}
