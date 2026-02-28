// ==========================================
// Triage Decision Tree Rules
// ==========================================

import type { TriageRule } from "../types/triage";

export const triageRules: TriageRule[] = [
  // ROOT: Initial Assessment
  {
    id: "root",
    title: "Initial Assessment",
    question: "Is the person conscious and breathing?",
    options: [
      {
        label: "Yes - Conscious & Breathing",
        value: "conscious_breathing",
        icon: "✅",
        next_rule_id: "assess_bleeding",
      },
      {
        label: "Conscious but NOT breathing normally",
        value: "conscious_not_breathing",
        icon: "😰",
        next_rule_id: "breathing_issue",
      },
      {
        label: "Unconscious but breathing",
        value: "unconscious_breathing",
        icon: "😴",
        severity_outcome: "high",
        recommendation:
          "Place in recovery position. Monitor breathing. Call emergency services (112) immediately.",
      },
      {
        label: "Unconscious and NOT breathing",
        value: "unconscious_not_breathing",
        icon: "🚨",
        severity_outcome: "critical",
        recommendation:
          "START CPR IMMEDIATELY! Call 112. Use the CPR Timer in this app. Push hard and fast (100-120/min). 30 compressions : 2 breaths.",
      },
    ],
    order_index: 0,
  },

  // Level 2: Breathing Issues
  {
    id: "breathing_issue",
    parent_rule_id: "root",
    title: "Breathing Assessment",
    question: "What type of breathing difficulty?",
    options: [
      {
        label: "Choking / airway obstruction",
        value: "choking",
        icon: "🫣",
        severity_outcome: "critical",
        recommendation:
          "Perform abdominal thrusts (Heimlich maneuver). 5 back blows alternating with 5 abdominal thrusts. Call 112 if not resolved.",
      },
      {
        label: "Wheezing / asthma-like",
        value: "wheezing",
        icon: "🫁",
        severity_outcome: "high",
        recommendation:
          "Help patient sit upright. Assist with prescribed inhaler if available. Call 112 if breathing worsens.",
      },
      {
        label: "Rapid shallow breathing",
        value: "rapid_shallow",
        icon: "💨",
        next_rule_id: "rapid_breathing_cause",
      },
      {
        label: "Gasping / irregular",
        value: "gasping",
        icon: "😵",
        severity_outcome: "critical",
        recommendation:
          "This may indicate cardiac arrest. Begin CPR immediately. Call 112.",
      },
    ],
    order_index: 1,
  },

  // Level 2: Bleeding Assessment
  {
    id: "assess_bleeding",
    parent_rule_id: "root",
    title: "Injury Assessment",
    question: "What is the main concern?",
    options: [
      {
        label: "Severe bleeding",
        value: "severe_bleeding",
        icon: "🩸",
        next_rule_id: "bleeding_type",
      },
      {
        label: "Chest pain / heart symptoms",
        value: "chest_pain",
        icon: "❤️‍🔥",
        severity_outcome: "critical",
        recommendation:
          "Call 112 immediately. Have patient sit/lie down. Loosen tight clothing. Give aspirin if available and not allergic. Do NOT let them exert themselves.",
      },
      {
        label: "Burns / chemical exposure",
        value: "burns",
        icon: "🔥",
        next_rule_id: "burn_severity",
      },
      {
        label: "Seizure / neurological",
        value: "seizure",
        icon: "🧠",
        severity_outcome: "high",
        recommendation:
          "Clear area around person. Do NOT restrain or put anything in mouth. Time the seizure. Call 112 if seizure lasts >5 min or person does not regain consciousness.",
      },
      {
        label: "Poisoning / overdose",
        value: "poisoning",
        icon: "☠️",
        severity_outcome: "critical",
        recommendation:
          "Call Poison Control or 112 immediately. Do NOT induce vomiting unless instructed. Try to identify the substance. Save any containers.",
      },
      {
        label: "Other / minor injury",
        value: "minor",
        icon: "🩹",
        severity_outcome: "low",
        recommendation:
          "Apply basic first aid. Clean wounds with water. Apply bandage. Monitor for worsening. Seek medical attention if needed.",
      },
    ],
    order_index: 2,
  },

  // Level 3: Bleeding Type
  {
    id: "bleeding_type",
    parent_rule_id: "assess_bleeding",
    title: "Bleeding Type",
    question: "How would you describe the bleeding?",
    options: [
      {
        label: "Bright red, spurting (arterial)",
        value: "arterial",
        icon: "🔴",
        severity_outcome: "critical",
        recommendation:
          "Apply direct pressure with clean cloth. Elevate limb above heart. Apply tourniquet if available and trained. Call 112 IMMEDIATELY. Do NOT remove pressure.",
      },
      {
        label: "Dark red, steady flow (venous)",
        value: "venous",
        icon: "🟤",
        severity_outcome: "high",
        recommendation:
          "Apply firm direct pressure. Elevate if possible. Keep pressure for at least 10 minutes. Call 112 if bleeding does not stop.",
      },
      {
        label: "Oozing / slow (capillary)",
        value: "capillary",
        icon: "🩸",
        severity_outcome: "medium",
        recommendation:
          "Clean wound thoroughly. Apply pressure with clean bandage. Most capillary bleeding stops on its own. Seek medical help if wound is deep or dirty.",
      },
    ],
    order_index: 3,
  },

  // Level 3: Burn Severity
  {
    id: "burn_severity",
    parent_rule_id: "assess_bleeding",
    title: "Burn Assessment",
    question: "How severe is the burn?",
    options: [
      {
        label: "Small area, red, painful (1st degree)",
        value: "first_degree",
        icon: "🟡",
        severity_outcome: "low",
        recommendation:
          "Cool under running water for 20 minutes. Do NOT use ice. Apply aloe vera. Take pain relief. Cover loosely.",
      },
      {
        label: "Blistering, very painful (2nd degree)",
        value: "second_degree",
        icon: "🟠",
        severity_outcome: "medium",
        recommendation:
          "Cool under running water for 20 minutes. Do NOT pop blisters. Cover with non-stick sterile dressing. Seek medical attention.",
      },
      {
        label: "Large area, white/charred, little pain (3rd degree)",
        value: "third_degree",
        icon: "🔴",
        severity_outcome: "critical",
        recommendation:
          "Call 112 IMMEDIATELY. Do NOT remove clothing stuck to burn. Cover loosely with clean sheet. Monitor for shock. Do NOT apply water to large burns.",
      },
      {
        label: "Chemical burn",
        value: "chemical",
        icon: "☠️",
        severity_outcome: "high",
        recommendation:
          "Remove contaminated clothing carefully. Flush with running water for 20+ minutes. Call 112 or Poison Control. Do NOT neutralize with other chemicals.",
      },
    ],
    order_index: 4,
  },

  // Level 3: Rapid Breathing Cause
  {
    id: "rapid_breathing_cause",
    parent_rule_id: "breathing_issue",
    title: "Cause Assessment",
    question: "What might be causing the rapid breathing?",
    options: [
      {
        label: "Anxiety / panic attack",
        value: "anxiety",
        icon: "😟",
        severity_outcome: "medium",
        recommendation:
          "Help person sit comfortably. Encourage slow, deep breathing. Breathe in 4 seconds, hold 4, out 4. Reassure them. If first episode, seek medical evaluation.",
      },
      {
        label: "Allergic reaction",
        value: "allergic",
        icon: "🤧",
        severity_outcome: "high",
        recommendation:
          "Check for swelling of face/throat. If they have an EpiPen, help them use it. Call 112 for severe reactions (anaphylaxis). Keep them sitting upright.",
      },
      {
        label: "Chest injury / trauma",
        value: "chest_trauma",
        icon: "💥",
        severity_outcome: "critical",
        recommendation:
          "Call 112 immediately. Support comfortable position. If open chest wound, seal with occlusive dressing. Monitor breathing closely.",
      },
      {
        label: "Unknown cause",
        value: "unknown",
        icon: "❓",
        severity_outcome: "high",
        recommendation:
          "Call 112. Keep person calm and seated. Monitor breathing rate. Be prepared to start CPR if breathing stops.",
      },
    ],
    order_index: 5,
  },
];
