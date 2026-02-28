// ==========================================
// Offline Context - Network Status & Sync
// ==========================================

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import {
    ensureLocalData,
    performFullSync,
    type SyncStatus,
} from "../services/syncService";

interface OfflineContextType {
  isOnline: boolean;
  syncStatus: SyncStatus;
  isDataReady: boolean;
  triggerSync: () => Promise<void>;
}

const OfflineContext = createContext<OfflineContextType | null>(null);

export function OfflineProvider({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isDataReady, setIsDataReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    lastSynced: null,
    pendingUploads: 0,
    isSyncing: false,
    error: null,
  });

  // Monitor network status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Initialize local data on mount
  useEffect(() => {
    ensureLocalData()
      .then(() => setIsDataReady(true))
      .catch(() => setIsDataReady(true)); // Still mark ready even on error
  }, []);

  // Auto-sync when coming back online
  useEffect(() => {
    if (isOnline && isDataReady) {
      performFullSync().then(setSyncStatus).catch(console.error);
    }
  }, [isOnline, isDataReady]);

  const triggerSync = useCallback(async () => {
    setSyncStatus((prev) => ({ ...prev, isSyncing: true }));
    const result = await performFullSync();
    setSyncStatus(result);
  }, []);

  return (
    <OfflineContext.Provider
      value={{
        isOnline,
        syncStatus,
        isDataReady,
        triggerSync,
      }}
    >
      {children}
    </OfflineContext.Provider>
  );
}

export function useOfflineContext(): OfflineContextType {
  const context = useContext(OfflineContext);
  if (!context) {
    throw new Error("useOfflineContext must be used within an OfflineProvider");
  }
  return context;
}
