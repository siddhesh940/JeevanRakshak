// ==========================================
// useEmergencyData Hook
// ==========================================

import { useCallback, useEffect, useState } from "react";
import {
    getEmergencyCategories,
    getEmergencyCategory,
    getGroupedCategories,
} from "../services/emergencyDataService";
import type {
    EmergencyCategory,
    EmergencyGroup,
    EmergencySearchFilters,
} from "../types/emergency";

export function useEmergencyList(filters?: EmergencySearchFilters) {
  const [categories, setCategories] = useState<EmergencyCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getEmergencyCategories(filters);
      setCategories(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    load();
  }, [load]);

  return { categories, isLoading, error, reload: load };
}

export function useEmergencyDetail(id: string | undefined) {
  const [category, setCategory] = useState<EmergencyCategory | null>(null);
  const [isLoading, setIsLoading] = useState(!!id);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    setIsLoading(true);
    getEmergencyCategory(id)
      .then((data) => {
        setCategory(data ?? null);
        setError(null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load");
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  return { category, isLoading, error };
}

export function useGroupedEmergencies() {
  const [grouped, setGrouped] = useState<Record<
    EmergencyGroup,
    EmergencyCategory[]
  > | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getGroupedCategories()
      .then(setGrouped)
      .finally(() => setIsLoading(false));
  }, []);

  return { grouped, isLoading };
}
