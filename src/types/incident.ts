// ==========================================
// Incident Types
// ==========================================

import type { SeverityLevel } from "./emergency";
import type { TriageResult } from "./triage";

export type IncidentStatus =
  | "reported"
  | "in_progress"
  | "resolved"
  | "false_alarm";

export interface IncidentLocation {
  latitude: number;
  longitude: number;
  address?: string;
  accuracy?: number;
}

export interface Incident {
  id: string;
  local_id: string;
  user_id?: string;
  category_id?: string;
  category_name?: string;
  location?: IncidentLocation;
  description: string;
  severity: SeverityLevel;
  status: IncidentStatus;
  triage_result?: TriageResult;
  actions_taken: string[];
  outcome?: string;
  synced: boolean;
  created_at: string;
  updated_at: string;
}

export interface IncidentFormData {
  category_id?: string;
  description: string;
  severity: SeverityLevel;
  actions_taken: string[];
  location?: IncidentLocation;
}
