// ==========================================
// SOS Context - Emergency Red Mode
// ==========================================

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { playAlertTone } from "../utils/audioUtils";
import { cancelVibration, vibrateSOSPattern } from "../utils/vibrationUtils";

interface SOSContextType {
  isSOSActive: boolean;
  activatesSOS: () => void;
  deactivateSOS: () => void;
  sosTimer: number; // seconds since SOS activated
  emergencyNumber: string;
}

const SOSContext = createContext<SOSContextType | null>(null);

const DEFAULT_EMERGENCY_NUMBER = "112";

export function SOSProvider({ children }: { children: ReactNode }) {
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [sosTimer, setSOSTimer] = useState(0);

  // SOS Timer
  useEffect(() => {
    if (!isSOSActive) return;

    const interval = setInterval(() => {
      setSOSTimer((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isSOSActive]);

  // SOS vibration & audio alerts every 10 seconds
  useEffect(() => {
    if (!isSOSActive) return;

    // Initial alert
    vibrateSOSPattern();
    playAlertTone();

    const interval = setInterval(() => {
      vibrateSOSPattern();
      playAlertTone();
    }, 10000);

    return () => {
      clearInterval(interval);
      cancelVibration();
    };
  }, [isSOSActive]);

  const activatesSOS = useCallback(() => {
    setIsSOSActive(true);
  }, []);

  const deactivateSOS = useCallback(() => {
    setIsSOSActive(false);
    setSOSTimer(0);
    cancelVibration();
  }, []);

  return (
    <SOSContext.Provider
      value={{
        isSOSActive,
        activatesSOS,
        deactivateSOS,
        sosTimer,
        emergencyNumber: DEFAULT_EMERGENCY_NUMBER,
      }}
    >
      {children}
    </SOSContext.Provider>
  );
}

export function useSOSContext(): SOSContextType {
  const context = useContext(SOSContext);
  if (!context) {
    throw new Error("useSOSContext must be used within an SOSProvider");
  }
  return context;
}
