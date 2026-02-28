// ==========================================
// IndexedDB Service - Offline Storage Layer
// ==========================================

import { type DBSchema, type IDBPDatabase, openDB } from "idb";
import type { EmergencyCategory } from "../types/emergency";
import type { Incident } from "../types/incident";
import type { TriageRule } from "../types/triage";

// ---- Schema ----

interface JeevanRakshakDB extends DBSchema {
  emergencyCategories: {
    key: string;
    value: EmergencyCategory;
    indexes: {
      "by-group": string;
      "by-severity": string;
      "by-name": string;
    };
  };
  triageRules: {
    key: string;
    value: TriageRule;
    indexes: {
      "by-category": string;
      "by-parent": string;
    };
  };
  incidents: {
    key: string;
    value: Incident;
    indexes: {
      "by-synced": string;
      "by-created": string;
      "by-status": string;
    };
  };
  appState: {
    key: string;
    value: {
      key: string;
      value: unknown;
      updated_at: string;
    };
  };
}

const DB_NAME = "jeevanrakshak-pro";
const DB_VERSION = 1;

let dbInstance: IDBPDatabase<JeevanRakshakDB> | null = null;

// ---- Init ----

export async function getDB(): Promise<IDBPDatabase<JeevanRakshakDB>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<JeevanRakshakDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Emergency categories store
      if (!db.objectStoreNames.contains("emergencyCategories")) {
        const catStore = db.createObjectStore("emergencyCategories", {
          keyPath: "id",
        });
        catStore.createIndex("by-group", "group");
        catStore.createIndex("by-severity", "severity");
        catStore.createIndex("by-name", "name");
      }

      // Triage rules store
      if (!db.objectStoreNames.contains("triageRules")) {
        const triageStore = db.createObjectStore("triageRules", {
          keyPath: "id",
        });
        triageStore.createIndex("by-category", "category_id");
        triageStore.createIndex("by-parent", "parent_rule_id");
      }

      // Incidents store
      if (!db.objectStoreNames.contains("incidents")) {
        const incidentStore = db.createObjectStore("incidents", {
          keyPath: "id",
        });
        incidentStore.createIndex("by-synced", "synced");
        incidentStore.createIndex("by-created", "created_at");
        incidentStore.createIndex("by-status", "status");
      }

      // App state store (key-value)
      if (!db.objectStoreNames.contains("appState")) {
        db.createObjectStore("appState", { keyPath: "key" });
      }
    },
  });

  return dbInstance;
}

// ---- Emergency Categories ----

export async function getAllCategories(): Promise<EmergencyCategory[]> {
  const db = await getDB();
  return db.getAll("emergencyCategories");
}

export async function getCategoryById(
  id: string,
): Promise<EmergencyCategory | undefined> {
  const db = await getDB();
  return db.get("emergencyCategories", id);
}

export async function getCategoriesByGroup(
  group: string,
): Promise<EmergencyCategory[]> {
  const db = await getDB();
  return db.getAllFromIndex("emergencyCategories", "by-group", group);
}

export async function saveCategory(category: EmergencyCategory): Promise<void> {
  const db = await getDB();
  await db.put("emergencyCategories", category);
}

export async function saveAllCategories(
  categories: EmergencyCategory[],
): Promise<void> {
  const db = await getDB();
  const tx = db.transaction("emergencyCategories", "readwrite");
  await Promise.all([...categories.map((cat) => tx.store.put(cat)), tx.done]);
}

export async function clearCategories(): Promise<void> {
  const db = await getDB();
  await db.clear("emergencyCategories");
}

// ---- Triage Rules ----

export async function getAllTriageRules(): Promise<TriageRule[]> {
  const db = await getDB();
  return db.getAll("triageRules");
}

export async function getTriageRuleById(
  id: string,
): Promise<TriageRule | undefined> {
  const db = await getDB();
  return db.get("triageRules", id);
}

export async function getTriageRulesByCategory(
  categoryId: string,
): Promise<TriageRule[]> {
  const db = await getDB();
  return db.getAllFromIndex("triageRules", "by-category", categoryId);
}

export async function saveAllTriageRules(rules: TriageRule[]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction("triageRules", "readwrite");
  await Promise.all([...rules.map((rule) => tx.store.put(rule)), tx.done]);
}

// ---- Incidents ----

export async function getAllIncidents(): Promise<Incident[]> {
  const db = await getDB();
  return db.getAll("incidents");
}

export async function getIncidentById(
  id: string,
): Promise<Incident | undefined> {
  const db = await getDB();
  return db.get("incidents", id);
}

export async function getUnsyncedIncidents(): Promise<Incident[]> {
  const db = await getDB();
  const index = db.transaction("incidents").store.index("by-synced");
  const results: Incident[] = [];
  let cursor = await index.openCursor("false");
  while (cursor) {
    results.push(cursor.value);
    cursor = await cursor.continue();
  }
  // Fallback: filter all
  if (results.length === 0) {
    const all = await db.getAll("incidents");
    return all.filter((i) => !i.synced);
  }
  return results;
}

export async function saveIncident(incident: Incident): Promise<void> {
  const db = await getDB();
  await db.put("incidents", incident);
}

export async function deleteIncident(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("incidents", id);
}

// ---- App State (generic key-value) ----

export async function getAppState<T>(key: string): Promise<T | undefined> {
  const db = await getDB();
  const entry = await db.get("appState", key);
  return entry?.value as T | undefined;
}

export async function setAppState<T>(key: string, value: T): Promise<void> {
  const db = await getDB();
  await db.put("appState", {
    key,
    value,
    updated_at: new Date().toISOString(),
  });
}

// ---- Data Version Tracking ----

export async function getDataVersion(tableName: string): Promise<number> {
  const version = await getAppState<number>(`version_${tableName}`);
  return version ?? 0;
}

export async function setDataVersion(
  tableName: string,
  version: number,
): Promise<void> {
  await setAppState(`version_${tableName}`, version);
}
