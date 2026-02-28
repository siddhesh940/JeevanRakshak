// ==========================================
// Emergency Types
// ==========================================

export type SeverityLevel = "critical" | "high" | "medium" | "low";

export type EmergencyGroup =
  | "trauma"
  | "environmental"
  | "medical"
  | "pediatric"
  | "toxicology"
  | "cardiac"
  | "respiratory"
  | "neurological"
  | "obstetric"
  | "disaster";

export interface EmergencyStep {
  order: number;
  title: string;
  description: string;
  warning?: string;
  duration_seconds?: number;
  illustration_key?: string;
}

export interface EscalationTrigger {
  condition: string;
  action: string;
  urgency: SeverityLevel;
}

export interface EmergencyCategory {
  id: string;
  name: string;
  group: EmergencyGroup;
  icon: string;
  severity: SeverityLevel;
  description: string;
  overview: string;
  signs_and_symptoms: string[];
  steps: EmergencyStep[];
  what_not_to_do: string[];
  escalation_triggers: EscalationTrigger[];
  tags: string[];
  audio_guide_url?: string;
  illustration_url?: string;
  version: number;
  is_active: boolean;
}

export interface EmergencySearchFilters {
  query?: string;
  group?: EmergencyGroup;
  severity?: SeverityLevel;
  tags?: string[];
}
