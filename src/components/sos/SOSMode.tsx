// ==========================================
// SOS Mode Component - Emergency Red Screen
// ==========================================

import { Clock, MapPin, Phone, Volume2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useSOSContext } from "../../contexts/SOSContext";
import { Button } from "../ui/Button";

export function SOSMode() {
  const { deactivateSOS, sosTimer, emergencyNumber } = useSOSContext();
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [showDeactivateConfirm, setShowDeactivateConfirm] = useState(false);

  // Get location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => {
          /* Location denied - silently handle */
        },
      );
    }
  }, []);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleDeactivate = () => {
    if (showDeactivateConfirm) {
      deactivateSOS();
    } else {
      setShowDeactivateConfirm(true);
      setTimeout(() => setShowDeactivateConfirm(false), 5000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-red-900 flex flex-col animate-pulse-slow">
      {/* Pulsing border effect */}
      <div className="absolute inset-0 border-4 border-red-500 animate-pulse pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2 text-red-200">
          <Clock size={16} />
          <span className="font-mono text-sm">{formatTimer(sosTimer)}</span>
        </div>
        <div className="flex items-center gap-1 text-red-300">
          <Volume2 size={16} className="animate-pulse" />
          <span className="text-xs">SOS Active</span>
        </div>
        <button
          onClick={handleDeactivate}
          aria-label="Deactivate SOS"
          className="p-2 rounded-full bg-red-800 hover:bg-red-700 text-red-200 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-8">
        {/* SOS Text */}
        <div className="space-y-2">
          <h1 className="text-7xl font-extrabold text-white tracking-widest animate-pulse">
            SOS
          </h1>
          <p className="text-red-200 text-lg font-medium">
            Emergency Mode Active
          </p>
        </div>

        {/* Call Button */}
        <a
          href={`tel:${emergencyNumber}`}
          className="w-40 h-40 rounded-full bg-white flex items-center justify-center shadow-2xl shadow-red-500/50 active:scale-95 transition-transform"
        >
          <div className="text-center">
            <Phone size={48} className="text-red-600 mx-auto" />
            <span className="text-red-600 font-bold text-lg mt-1 block">
              {emergencyNumber}
            </span>
          </div>
        </a>

        <p className="text-red-200 font-medium animate-pulse">
          TAP TO CALL EMERGENCY
        </p>

        {/* Location Info */}
        {location && (
          <div className="flex items-center gap-2 bg-red-800/50 px-4 py-2 rounded-xl">
            <MapPin size={16} className="text-red-300" />
            <span className="text-sm text-red-200 font-mono">
              {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
            </span>
          </div>
        )}
      </div>

      {/* Deactivate */}
      <div className="p-6">
        <Button
          variant="ghost"
          size="lg"
          fullWidth
          onClick={handleDeactivate}
          className={
            showDeactivateConfirm
              ? "border-2 border-white text-white"
              : "text-red-300 border border-red-700"
          }
        >
          {showDeactivateConfirm ? "TAP AGAIN TO DEACTIVATE" : "Deactivate SOS"}
        </Button>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { background-color: rgb(127, 29, 29); }
          50% { background-color: rgb(153, 27, 27); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
