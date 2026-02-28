// ==========================================
// Sync Service - Offline-to-Online Synchronization
// ==========================================

import {
    getAllCategories,
    getDataVersion,
    getUnsyncedIncidents,
    saveAllCategories,
    saveAllTriageRules,
    saveIncident,
    setDataVersion,
} from "./indexedDB";
import { isSupabaseConfigured, supabase } from "./supabase";

export interface SyncStatus {
  lastSynced: string | null;
  pendingUploads: number;
  isSyncing: boolean;
  error: string | null;
}

let syncInProgress = false;

// ---- Full Sync ----

export async function performFullSync(): Promise<SyncStatus> {
  if (syncInProgress) {
    return {
      lastSynced: null,
      pendingUploads: 0,
      isSyncing: true,
      error: "Sync already in progress",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      lastSynced: null,
      pendingUploads: 0,
      isSyncing: false,
      error: "Supabase not configured - running in offline mode",
    };
  }

  syncInProgress = true;
  const errors: string[] = [];

  try {
    // 1. Sync emergency categories (server -> local)
    await syncEmergencyCategories().catch((e) =>
      errors.push(`Categories: ${e instanceof Error ? e.message : String(e)}`),
    );

    // 2. Sync triage rules (server -> local)
    await syncTriageRules().catch((e) =>
      errors.push(`Triage: ${e instanceof Error ? e.message : String(e)}`),
    );

    // 3. Upload unsynced incidents (local -> server)
    await uploadUnsyncedIncidents().catch((e) =>
      errors.push(`Incidents: ${e instanceof Error ? e.message : String(e)}`),
    );

    const unsynced = await getUnsyncedIncidents();

    return {
      lastSynced: new Date().toISOString(),
      pendingUploads: unsynced.length,
      isSyncing: false,
      error: errors.length > 0 ? errors.join("; ") : null,
    };
  } finally {
    syncInProgress = false;
  }
}

// ---- Emergency Categories Sync ----

async function syncEmergencyCategories(): Promise<void> {
  if (!navigator.onLine) return;

  // Check server version
  const { data: versionData } = await supabase
    .from("data_versions")
    .select("current_version")
    .eq("table_name", "emergency_categories")
    .single();

  const serverVersion = versionData?.current_version ?? 1;
  const localVersion = await getDataVersion("emergency_categories");

  if (serverVersion <= localVersion) return; // Up to date

  // Fetch all categories from server
  const { data, error } = await supabase
    .from("emergency_categories")
    .select("*")
    .eq("is_active", true)
    .order("group_name");

  if (error) throw error;
  if (!data || data.length === 0) return;

  // Map to local format
  const categories = data.map((row) => ({
    id: row.id,
    name: row.name,
    group: row.group_name,
    icon: row.icon || "🏥",
    severity: row.severity,
    description: row.description || "",
    overview: row.overview || "",
    signs_and_symptoms: row.signs_and_symptoms || [],
    steps: row.steps || [],
    what_not_to_do: row.what_not_to_do || [],
    escalation_triggers: row.escalation_triggers || [],
    tags: row.tags || [],
    audio_guide_url: row.audio_guide_url,
    illustration_url: row.illustration_url,
    version: row.version || 1,
    is_active: row.is_active,
  }));

  await saveAllCategories(categories);
  await setDataVersion("emergency_categories", serverVersion);
}

// ---- Triage Rules Sync ----

async function syncTriageRules(): Promise<void> {
  if (!navigator.onLine) return;

  const { data: versionData } = await supabase
    .from("data_versions")
    .select("current_version")
    .eq("table_name", "triage_rules")
    .single();

  const serverVersion = versionData?.current_version ?? 1;
  const localVersion = await getDataVersion("triage_rules");

  if (serverVersion <= localVersion) return;

  const { data, error } = await supabase
    .from("triage_rules")
    .select("*")
    .order("order_index");

  if (error) throw error;
  if (!data || data.length === 0) return;

  const rules = data.map((row) => ({
    id: row.id,
    category_id: row.category_id,
    title: row.title,
    question: row.question,
    options: row.options || [],
    parent_rule_id: row.parent_rule_id,
    severity_outcome: row.severity_outcome,
    recommendation: row.recommendation,
    order_index: row.order_index || 0,
  }));

  await saveAllTriageRules(rules);
  await setDataVersion("triage_rules", serverVersion);
}

// ---- Upload Unsynced Incidents ----

async function uploadUnsyncedIncidents(): Promise<void> {
  if (!navigator.onLine) return;

  const unsynced = await getUnsyncedIncidents();
  if (unsynced.length === 0) return;

  for (const incident of unsynced) {
    const { error } = await supabase.from("incidents").upsert({
      id: incident.id,
      user_id: incident.user_id,
      category_id: incident.category_id,
      latitude: incident.location?.latitude,
      longitude: incident.location?.longitude,
      address: incident.location?.address,
      description: incident.description,
      severity: incident.severity,
      status: incident.status,
      triage_result: incident.triage_result,
      actions_taken: incident.actions_taken,
      outcome: incident.outcome,
      local_id: incident.local_id,
      synced: true,
      created_at: incident.created_at,
      updated_at: new Date().toISOString(),
    });

    if (!error) {
      await saveIncident({ ...incident, synced: true });
    }
  }
}

// ---- Initial Data Load ----

export async function ensureLocalData(): Promise<void> {
  const localCategories = await getAllCategories();

  if (localCategories.length === 0) {
    // Load bundled data
    const { emergencyCategories } = await import("../data/emergencyCategories");
    await saveAllCategories(emergencyCategories);

    const { triageRules } = await import("../data/triageRules");
    await saveAllTriageRules(triageRules);
  }

  // Try to sync from server in background
  if (navigator.onLine && isSupabaseConfigured()) {
    performFullSync().catch(console.error);
  }
}

// ---- Background Sync Registration ----

export function registerBackgroundSync(): void {
  if ("serviceWorker" in navigator && "SyncManager" in window) {
    navigator.serviceWorker.ready
      .then((registration) => {
        return (
          registration as unknown as {
            sync: { register: (tag: string) => Promise<void> };
          }
        ).sync.register("sync-incidents");
      })
      .catch(console.error);
  }
}
