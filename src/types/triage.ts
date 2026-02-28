// ==========================================
// Triage Types
// ==========================================

import type { SeverityLevel } from "./emergency";

export interface TriageOption {
  label: string;
  value: string;
  next_rule_id?: string;
  severity_outcome?: SeverityLevel;
  recommendation?: string;
  icon?: string;
}

export interface TriageRule {
  id: string;
  category_id?: string;
  title: string;
  question: string;
  options: TriageOption[];
  parent_rule_id?: string;
  severity_outcome?: SeverityLevel;
  recommendation?: string;
  order_index: number;
}

export interface TriageSession {
  id: string;
  started_at: string;
  answers: TriageAnswer[];
  current_rule_id: string;
  result?: TriageResult;
}

export interface TriageAnswer {
  rule_id: string;
  question: string;
  selected_option: string;
  timestamp: string;
}

export interface TriageResult {
  severity: SeverityLevel;
  recommendation: string;
  suggested_category_id?: string;
  suggested_category_name?: string;
  call_emergency: boolean;
  timestamp: string;
}
