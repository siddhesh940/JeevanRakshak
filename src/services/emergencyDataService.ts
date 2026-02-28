// ==========================================
// Emergency Data Service
// ==========================================

import type {
    EmergencyCategory,
    EmergencyGroup,
    EmergencySearchFilters,
    SeverityLevel,
} from "../types/emergency";
import {
    getAllCategories,
    getCategoriesByGroup,
    getCategoryById,
} from "./indexedDB";

// ---- Queries ----

export async function getEmergencyCategories(
  filters?: EmergencySearchFilters,
): Promise<EmergencyCategory[]> {
  let categories: EmergencyCategory[];

  if (filters?.group) {
    categories = await getCategoriesByGroup(filters.group);
  } else {
    categories = await getAllCategories();
  }

  // Filter active only
  categories = categories.filter((c) => c.is_active);

  // Text search
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    categories = categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }

  // Severity filter
  if (filters?.severity) {
    categories = categories.filter((c) => c.severity === filters.severity);
  }

  // Tag filter
  if (filters?.tags && filters.tags.length > 0) {
    categories = categories.filter((c) =>
      filters.tags!.some((tag) => c.tags.includes(tag)),
    );
  }

  return categories;
}

export async function getEmergencyCategory(
  id: string,
): Promise<EmergencyCategory | undefined> {
  return getCategoryById(id);
}

// ---- Grouped Data ----

export async function getGroupedCategories(): Promise<
  Record<EmergencyGroup, EmergencyCategory[]>
> {
  const allCategories = await getAllCategories();
  const grouped: Record<string, EmergencyCategory[]> = {};

  for (const cat of allCategories) {
    if (!cat.is_active) continue;
    if (!grouped[cat.group]) grouped[cat.group] = [];
    grouped[cat.group].push(cat);
  }

  return grouped as Record<EmergencyGroup, EmergencyCategory[]>;
}

// ---- Severity Helpers ----

const SEVERITY_ORDER: Record<SeverityLevel, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export function sortBySeverity(
  categories: EmergencyCategory[],
): EmergencyCategory[] {
  return [...categories].sort(
    (a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity],
  );
}

export function getSeverityColor(severity: SeverityLevel): string {
  switch (severity) {
    case "critical":
      return "text-red-500 bg-red-500/10 border-red-500/30";
    case "high":
      return "text-orange-500 bg-orange-500/10 border-orange-500/30";
    case "medium":
      return "text-yellow-500 bg-yellow-500/10 border-yellow-500/30";
    case "low":
      return "text-green-500 bg-green-500/10 border-green-500/30";
  }
}

export function getSeverityLabel(severity: SeverityLevel): string {
  switch (severity) {
    case "critical":
      return "🔴 Critical";
    case "high":
      return "🟠 High";
    case "medium":
      return "🟡 Medium";
    case "low":
      return "🟢 Low";
  }
}

export function getGroupDisplayName(group: EmergencyGroup): string {
  const names: Record<EmergencyGroup, string> = {
    trauma: "🩹 Trauma & Injuries",
    environmental: "🌡️ Environmental",
    medical: "🏥 Medical",
    pediatric: "👶 Pediatric",
    toxicology: "☠️ Toxicology",
    cardiac: "❤️ Cardiac",
    respiratory: "🫁 Respiratory",
    neurological: "🧠 Neurological",
    obstetric: "🤰 Obstetric",
    disaster: "🌊 Disaster",
  };
  return names[group] || group;
}
