// ==========================================
// Emergency Categories - Bundled Offline Data
// Phase 5: 100 Emergency Categories (10 per group)
// ==========================================

import type { EmergencyCategory } from "../types/emergency";

export const emergencyCategories: EmergencyCategory[] = [
  // ── CARDIAC ───────────────────────────────────────
  {
    id: "cardiac-arrest",
    name: "Cardiac Arrest",
    group: "cardiac",
    icon: "HeartPulse",
    severity: "critical",
    description:
      "Heart stops beating — immediate CPR and defibrillation required.",
    overview:
      "Cardiac arrest occurs when the heart suddenly stops pumping blood. Without immediate intervention, death occurs within minutes. Chain of survival: Early recognition → Call emergency → CPR → Defibrillation → Advanced care.",
    signs_and_symptoms: [
      "Sudden collapse",
      "No pulse",
      "No breathing or only gasping",
      "Loss of consciousness",
      "Skin turns pale or blue",
    ],
    steps: [
      {
        order: 1,
        title: "Ensure Scene Safety",
        description:
          "Check surroundings for hazards. Wear gloves if available.",
        duration_seconds: 5,
      },
      {
        order: 2,
        title: "Check Responsiveness",
        description:
          "Tap shoulders firmly and shout 'Are you okay?' Look for chest rise.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Call Emergency Services",
        description:
          "Dial 112 / 108. Put on speaker. Send someone to get an AED if available.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Begin Chest Compressions",
        description:
          "Place heel of hand on center of chest. Push hard and fast — 5–6 cm deep, 100–120 BPM. Allow full chest recoil.",
        warning:
          "Do NOT stop compressions unless relieved or patient recovers.",
        duration_seconds: 120,
        illustration_key: "cpr_compressions",
      },
      {
        order: 5,
        title: "Give Rescue Breaths (if trained)",
        description:
          "After 30 compressions, tilt head back, lift chin. Give 2 breaths, each over 1 second, watching for chest rise.",
        duration_seconds: 10,
      },
      {
        order: 6,
        title: "Continue CPR Cycles",
        description:
          "Alternate 30 compressions and 2 breaths. Switch rescuers every 2 minutes. Do NOT stop until help arrives or patient shows signs of life.",
        duration_seconds: 120,
      },
      {
        order: 7,
        title: "Use AED if Available",
        description:
          "Turn on AED, attach pads to bare chest. Follow voice prompts. Resume CPR immediately after shock.",
        warning:
          "Ensure no one is touching the patient when shock is delivered.",
      },
    ],
    what_not_to_do: [
      "Do NOT delay starting CPR to find an AED",
      "Do NOT compress too slowly or too shallowly",
      "Do NOT interrupt compressions for more than 10 seconds",
      "Do NOT place AED pads over pacemaker bump",
      "Do NOT give up — continue until help arrives",
    ],
    escalation_triggers: [
      {
        condition: "No AED available and no pulse after 5 minutes",
        action: "Continue CPR, escalate call urgency",
        urgency: "critical",
      },
      {
        condition: "Patient regains pulse but not breathing",
        action: "Place in recovery position, monitor breathing",
        urgency: "high",
      },
    ],
    tags: ["cpr", "aed", "heart", "sudden death", "compressions"],
    version: 1,
    is_active: true,
  },

  // ── TRAUMA ────────────────────────────────────────
  {
    id: "severe-bleeding",
    name: "Severe Bleeding",
    group: "trauma",
    icon: "Droplets",
    severity: "critical",
    description:
      "Life-threatening hemorrhage from wound — immediate pressure and tourniquet may be required.",
    overview:
      "Severe external bleeding can lead to hemorrhagic shock and death within minutes. Direct pressure is the first intervention. Tourniquet use is appropriate for extremity bleeding that cannot be controlled by pressure alone.",
    signs_and_symptoms: [
      "Profuse blood flow from wound",
      "Blood soaking through dressings",
      "Rapid, weak pulse",
      "Pale, cool, clammy skin",
      "Confusion or altered consciousness",
      "Dizziness or fainting",
    ],
    steps: [
      {
        order: 1,
        title: "Ensure Scene Safety",
        description: "Put on gloves / use a barrier. Ensure no ongoing threat.",
        duration_seconds: 5,
      },
      {
        order: 2,
        title: "Apply Direct Pressure",
        description:
          "Use a clean cloth or gauze. Press firmly on the wound with both hands. Do NOT remove the first dressing — add more on top if soaked through.",
        warning: "Do NOT lift the dressing to check — this disrupts clotting.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Call Emergency Services",
        description:
          "Dial 112 / 108. Describe location and severity of bleeding.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Elevate the Limb (if applicable)",
        description:
          "Raise the injured limb above heart level while maintaining pressure.",
      },
      {
        order: 5,
        title: "Apply Tourniquet (if bleeding won't stop)",
        description:
          "Place tourniquet 5-7 cm above the wound (not on a joint). Tighten until bleeding stops. Note the time of application.",
        warning:
          "Only use a tourniquet on extremities. Do NOT loosen once applied.",
      },
      {
        order: 6,
        title: "Treat for Shock",
        description:
          "Lay patient flat, elevate legs 15-30 cm. Cover with blanket. Do NOT give food or drink.",
        duration_seconds: 60,
      },
    ],
    what_not_to_do: [
      "Do NOT remove impaled objects",
      "Do NOT apply a tourniquet to the neck or torso",
      "Do NOT give aspirin (increases bleeding)",
      "Do NOT elevate limb if fracture is suspected",
    ],
    escalation_triggers: [
      {
        condition:
          "Bleeding not controlled after 10 minutes of direct pressure",
        action: "Apply tourniquet, urgently expedite EMS",
        urgency: "critical",
      },
      {
        condition: "Patient becomes unresponsive",
        action: "Check airway and breathing, be ready to start CPR",
        urgency: "critical",
      },
    ],
    tags: [
      "hemorrhage",
      "wound",
      "tourniquet",
      "blood loss",
      "shock",
      "pressure",
    ],
    version: 1,
    is_active: true,
  },

  // ── RESPIRATORY ───────────────────────────────────
  {
    id: "choking-adult",
    name: "Choking (Adult)",
    group: "respiratory",
    icon: "Wind",
    severity: "critical",
    description:
      "Airway obstruction by foreign body — Heimlich maneuver required.",
    overview:
      "Choking occurs when food or an object blocks the airway. If the person cannot cough, speak, or breathe, the obstruction is severe and requires immediate abdominal thrusts (Heimlich maneuver).",
    signs_and_symptoms: [
      "Universal choking sign — clutching throat",
      "Cannot speak or cry out",
      "Weak or no cough",
      "High-pitched wheezing",
      "Skin turning blue (cyanosis)",
      "Loss of consciousness (if prolonged)",
    ],
    steps: [
      {
        order: 1,
        title: "Assess Severity",
        description:
          "Ask 'Are you choking?' If the person can cough forcefully, encourage continued coughing. If they cannot speak, cough, or breathe — act immediately.",
        duration_seconds: 5,
      },
      {
        order: 2,
        title: "Call for Help",
        description:
          "Shout for assistance. Have someone call 112 / 108 if obstruction is severe.",
        duration_seconds: 5,
      },
      {
        order: 3,
        title: "Give 5 Back Blows",
        description:
          "Stand to the side and slightly behind. Support chest with one hand. Deliver 5 sharp blows between shoulder blades with heel of your hand.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Give 5 Abdominal Thrusts",
        description:
          "Stand behind the person, place fist above navel. Grasp fist with other hand. Thrust inward and upward firmly.",
        warning:
          "Do NOT use abdominal thrusts on pregnant women or infants — use chest thrusts instead.",
        duration_seconds: 15,
        illustration_key: "heimlich_maneuver",
      },
      {
        order: 5,
        title: "Repeat Until Clear",
        description:
          "Alternate 5 back blows and 5 abdominal thrusts. Continue until the object is expelled or the person becomes unconscious.",
      },
      {
        order: 6,
        title: "If Person Becomes Unconscious",
        description:
          "Lower them to the ground. Call 112. Begin CPR — check mouth for visible object before each set of breaths.",
        warning: "Do NOT perform blind finger sweeps.",
      },
    ],
    what_not_to_do: [
      "Do NOT perform abdominal thrusts on infants or pregnant women",
      "Do NOT perform blind finger sweeps",
      "Do NOT slap the person on the back while they are upright (ineffective)",
      "Do NOT give water to try to 'wash down' the object",
    ],
    escalation_triggers: [
      {
        condition: "Person becomes unconscious",
        action: "Begin CPR immediately, check airway before breaths",
        urgency: "critical",
      },
      {
        condition: "Object not dislodged after 5 cycles",
        action: "Continue efforts, ensure EMS en route",
        urgency: "critical",
      },
    ],
    tags: ["airway", "heimlich", "obstruction", "foreign body", "breathing"],
    version: 1,
    is_active: true,
  },

  // ── ENVIRONMENTAL ─────────────────────────────────
  {
    id: "heat-stroke",
    name: "Heat Stroke",
    group: "environmental",
    icon: "Thermometer",
    severity: "critical",
    description:
      "Body temperature rises above 40°C — medical emergency requiring rapid cooling.",
    overview:
      "Heat stroke is the most severe heat-related illness. The body's cooling system fails, leading to rapidly rising core temperature. Without treatment, it can cause organ damage, brain injury, and death. Rapid cooling is the priority.",
    signs_and_symptoms: [
      "Body temperature above 40°C (104°F)",
      "Hot, red, dry OR damp skin",
      "Rapid, strong pulse",
      "Headache and dizziness",
      "Nausea or vomiting",
      "Confusion, slurred speech",
      "Loss of consciousness",
      "Seizures",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Services",
        description:
          "Dial 112 / 108. Heat stroke is a life-threatening emergency.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Move to Cool Area",
        description:
          "Get the person into shade or an air-conditioned room immediately.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Begin Rapid Cooling",
        description:
          "Remove excess clothing. Apply cold water or ice packs to neck, armpits, and groin. Fan the person aggressively. If possible, immerse in cold water bath.",
        warning:
          "Do NOT use ice water immersion if the person is unconscious and alone.",
        duration_seconds: 120,
      },
      {
        order: 4,
        title: "Monitor Temperature",
        description:
          "Continue cooling until body temperature drops below 38.5°C. If no thermometer, cool until shivering begins.",
      },
      {
        order: 5,
        title: "Position for Safety",
        description:
          "If conscious, have them sit up slightly. If unconscious, place in recovery position.",
      },
    ],
    what_not_to_do: [
      "Do NOT give fluids if the person is unconscious or vomiting",
      "Do NOT use alcohol rubs for cooling",
      "Do NOT delay cooling while waiting for EMS",
      "Do NOT ignore early warning signs (heat exhaustion)",
    ],
    escalation_triggers: [
      {
        condition: "Temperature doesn't decrease within 15 minutes of cooling",
        action: "Intensify cooling efforts, expedite EMS",
        urgency: "critical",
      },
      {
        condition: "Seizures begin",
        action: "Protect from injury, do NOT restrain, ensure EMS en route",
        urgency: "critical",
      },
    ],
    tags: ["heat", "temperature", "cooling", "sunstroke", "hyperthermia"],
    version: 1,
    is_active: true,
  },

  // ── NEUROLOGICAL ──────────────────────────────────
  {
    id: "stroke-recognition",
    name: "Stroke (FAST)",
    group: "neurological",
    icon: "Brain",
    severity: "critical",
    description:
      "Brain blood supply disrupted — use FAST test for rapid recognition.",
    overview:
      "A stroke occurs when blood supply to part of the brain is cut off (ischemic) or a blood vessel bursts (hemorrhagic). Every minute without treatment destroys ~1.9 million neurons. Use the FAST test: Face drooping, Arm weakness, Speech difficulty, Time to call emergency.",
    signs_and_symptoms: [
      "Face drooping on one side",
      "Arm weakness — cannot raise both arms equally",
      "Speech slurred or confused",
      "Sudden severe headache with no known cause",
      "Sudden vision loss in one or both eyes",
      "Sudden dizziness or loss of balance",
      "Sudden confusion",
    ],
    steps: [
      {
        order: 1,
        title: "Perform FAST Test",
        description:
          "F — Face: Ask them to smile. Is one side drooping? A — Arms: Ask them to raise both arms. Does one drift down? S — Speech: Ask them to repeat a phrase. Is it slurred? T — Time: If any sign is positive, call emergency immediately.",
        duration_seconds: 30,
        illustration_key: "fast_test",
      },
      {
        order: 2,
        title: "Call Emergency Services",
        description:
          "Dial 112 / 108 immediately. State 'suspected stroke' and note the time symptoms started — this is critical for treatment decisions.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "Keep Person Comfortable",
        description:
          "Help them sit or lie in a comfortable position with head and shoulders slightly raised. Loosen tight clothing.",
      },
      {
        order: 4,
        title: "Monitor and Reassure",
        description:
          "Stay with them. Talk calmly. Monitor breathing. Note any changes in symptoms to report to EMS.",
      },
      {
        order: 5,
        title: "If Person Becomes Unconscious",
        description:
          "Place in recovery position. Check breathing. Be prepared to start CPR if breathing stops.",
        warning: "Do NOT leave the person alone.",
      },
    ],
    what_not_to_do: [
      "Do NOT give aspirin (could be hemorrhagic stroke)",
      "Do NOT give food or drink (swallowing may be impaired)",
      "Do NOT wait to see if symptoms improve — time is brain",
      "Do NOT let the person drive themselves to hospital",
    ],
    escalation_triggers: [
      {
        condition: "Person loses consciousness",
        action: "Recovery position, check airway, prepare for CPR",
        urgency: "critical",
      },
      {
        condition: "Symptoms worsen rapidly",
        action: "Expedite EMS, provide constant updates",
        urgency: "critical",
      },
    ],
    tags: [
      "brain",
      "FAST",
      "face drooping",
      "arm weakness",
      "speech",
      "paralysis",
    ],
    version: 1,
    is_active: true,
  },

  // ── TOXICOLOGY ────────────────────────────────────
  {
    id: "poisoning-ingestion",
    name: "Poisoning (Ingestion)",
    group: "toxicology",
    icon: "Skull",
    severity: "high",
    description:
      "Toxic substance swallowed — identify substance, call poison control.",
    overview:
      "Ingested poisoning includes medications, chemicals, plants, and household products. Treatment depends on the substance. Never induce vomiting unless directed by poison control. Bring the container or substance to the hospital.",
    signs_and_symptoms: [
      "Nausea or vomiting",
      "Abdominal pain or cramping",
      "Drowsiness or confusion",
      "Burns around mouth or lips",
      "Unusual breath odor",
      "Difficulty breathing",
      "Seizures (in severe cases)",
    ],
    steps: [
      {
        order: 1,
        title: "Identify the Substance",
        description:
          "Determine what was ingested, how much, and when. Keep the container, label, or sample. Check mouth for residue or burns.",
        duration_seconds: 30,
      },
      {
        order: 2,
        title: "Call Poison Control / Emergency",
        description:
          "Call National Poison Helpline or 112. Provide substance name, amount, person's age and weight, time of ingestion, and current symptoms.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Follow Professional Guidance",
        description:
          "Do exactly as directed by poison control. They may advise activated charcoal, dilution with water, or immediate hospital transport.",
      },
      {
        order: 4,
        title: "Monitor Vital Signs",
        description:
          "Check breathing, pulse, and level of consciousness regularly. Note any changes to report to medical team.",
      },
      {
        order: 5,
        title: "Position for Safety",
        description:
          "If conscious, keep sitting upright. If vomiting, lean forward. If unconscious, place in recovery position.",
      },
    ],
    what_not_to_do: [
      "Do NOT induce vomiting unless directed by poison control",
      "Do NOT give activated charcoal without medical advice",
      "Do NOT give milk or water as an antidote (myth)",
      "Do NOT wait for symptoms before calling poison control",
      "Do NOT leave the person alone",
    ],
    escalation_triggers: [
      {
        condition: "Seizures or loss of consciousness",
        action: "Call 112, protect airway, recovery position",
        urgency: "critical",
      },
      {
        condition: "Breathing becomes difficult or stops",
        action: "Begin rescue breathing / CPR, call 112",
        urgency: "critical",
      },
    ],
    tags: ["poison", "overdose", "chemical", "ingestion", "toxin", "substance"],
    version: 1,
    is_active: true,
  },

  // ── MEDICAL ───────────────────────────────────────
  {
    id: "diabetic-emergency",
    name: "Diabetic Emergency",
    group: "medical",
    icon: "Syringe",
    severity: "high",
    description:
      "Blood sugar dangerously high or low — rapid sugar for hypoglycemia, EMS for hyperglycemia.",
    overview:
      "Diabetic emergencies include hypoglycemia (low blood sugar) and hyperglycemia (high blood sugar). Hypoglycemia is more immediately dangerous and can progress to seizures and unconsciousness within minutes. When in doubt, give sugar — it helps hypoglycemia and won't significantly worsen hyperglycemia short-term.",
    signs_and_symptoms: [
      "Confusion or irritability",
      "Sweating and shakiness (low sugar)",
      "Fruity breath odor (high sugar)",
      "Rapid heartbeat",
      "Hunger (low sugar)",
      "Excessive thirst and urination (high sugar)",
      "Blurred vision",
      "Seizures or loss of consciousness",
    ],
    steps: [
      {
        order: 1,
        title: "Check for Medical ID",
        description:
          "Look for a medical alert bracelet or necklace. Check for insulin pump or glucose monitor.",
        duration_seconds: 10,
      },
      {
        order: 2,
        title: "Assess Consciousness",
        description:
          "If conscious, ask about their diabetes, when they last ate, and if they took insulin.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "Give Sugar (if conscious)",
        description:
          "If the person can swallow safely: give fruit juice, regular soda, glucose tablets, or sugar dissolved in water. Wait 10-15 minutes for improvement.",
        warning:
          "Do NOT give food or drink if the person is unconscious or cannot swallow.",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "Call Emergency if No Improvement",
        description:
          "If symptoms don't improve in 15 minutes, or if you suspect high blood sugar, call 112 / 108.",
        duration_seconds: 15,
      },
      {
        order: 5,
        title: "If Unconscious",
        description:
          "Place in recovery position. Call 112 immediately. Check breathing. Do NOT give anything by mouth. If available, administer glucagon kit per instructions.",
      },
    ],
    what_not_to_do: [
      "Do NOT give insulin unless you are trained and certain it's needed",
      "Do NOT give food or drink to unconscious person",
      "Do NOT delay calling EMS for unconscious diabetic patient",
      "Do NOT assume — when in doubt, give sugar",
    ],
    escalation_triggers: [
      {
        condition: "Person becomes unconscious",
        action: "Recovery position, call 112, administer glucagon if available",
        urgency: "critical",
      },
      {
        condition: "Seizure occurs",
        action: "Protect from injury, call 112, do NOT restrain",
        urgency: "critical",
      },
    ],
    tags: [
      "diabetes",
      "blood sugar",
      "hypoglycemia",
      "hyperglycemia",
      "insulin",
      "glucose",
    ],
    version: 1,
    is_active: true,
  },

  // ── PEDIATRIC ─────────────────────────────────────
  {
    id: "febrile-seizure",
    name: "Febrile Seizure (Child)",
    group: "pediatric",
    icon: "Baby",
    severity: "high",
    description:
      "Seizure triggered by fever in young child — protect from injury, cool gently.",
    overview:
      "Febrile seizures occur in children aged 6 months to 5 years when body temperature rises rapidly. While frightening, most febrile seizures are harmless and stop on their own within 5 minutes. The child does NOT need CPR during a seizure unless breathing stops afterward.",
    signs_and_symptoms: [
      "Sudden stiffening of body",
      "Jerking or twitching of arms and legs",
      "Eyes rolling back",
      "Loss of consciousness",
      "Fever (often above 38.5°C)",
      "May last 1-5 minutes",
      "Drowsiness or confusion after seizure",
    ],
    steps: [
      {
        order: 1,
        title: "Stay Calm and Note the Time",
        description:
          "Look at the clock. Time the seizure. Most stop within 1-3 minutes.",
        duration_seconds: 5,
      },
      {
        order: 2,
        title: "Protect from Injury",
        description:
          "Clear the area around the child. Place on a soft surface if possible. Remove nearby objects that could cause injury.",
        warning: "Do NOT restrain the child or put anything in their mouth.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "Position on Side",
        description:
          "Gently roll the child onto their side (recovery position) to prevent choking on saliva or vomit.",
        duration_seconds: 10,
      },
      {
        order: 4,
        title: "Cool Gently After Seizure Stops",
        description:
          "Remove excess clothing. Sponge with lukewarm (not cold) water. Give age-appropriate fever reducer once alert and able to swallow.",
        warning:
          "Do NOT put the child in a cold bath during or after the seizure.",
      },
      {
        order: 5,
        title: "Seek Medical Attention",
        description:
          "Call 112 if seizure lasts more than 5 minutes, or if it's the child's first seizure. See a doctor even if the seizure stops — to identify the cause of fever.",
      },
    ],
    what_not_to_do: [
      "Do NOT put anything in the child's mouth",
      "Do NOT restrain the child during the seizure",
      "Do NOT use cold water or ice baths",
      "Do NOT try to stop the seizure movements",
      "Do NOT give medication during the seizure",
    ],
    escalation_triggers: [
      {
        condition: "Seizure lasts more than 5 minutes",
        action: "Call 112 immediately — status epilepticus risk",
        urgency: "critical",
      },
      {
        condition: "Child not breathing after seizure stops",
        action: "Begin pediatric CPR, call 112",
        urgency: "critical",
      },
      {
        condition: "Multiple seizures in short period",
        action: "Call 112, keep in recovery position between episodes",
        urgency: "high",
      },
    ],
    tags: ["child", "fever", "seizure", "convulsion", "pediatric", "baby"],
    version: 1,
    is_active: true,
  },

  // ── OBSTETRIC ─────────────────────────────────────
  {
    id: "emergency-childbirth",
    name: "Emergency Childbirth",
    group: "obstetric",
    icon: "HeartHandshake",
    severity: "high",
    description:
      "Delivery happening outside hospital — support natural process, protect baby.",
    overview:
      "Emergency childbirth occurs when labor progresses too fast to reach a hospital. Most deliveries proceed naturally. Your role is to support the process, keep everything clean, and protect the baby. Call emergency services immediately — paramedics can guide you by phone.",
    signs_and_symptoms: [
      "Strong, regular contractions less than 2 minutes apart",
      "Urge to push that cannot be resisted",
      "Water has broken",
      "Baby's head visible at vaginal opening",
      "Feeling of pressure in pelvis",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Services",
        description:
          "Dial 112 / 108 immediately. Keep phone on speaker — they can guide you through delivery.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Prepare Clean Area",
        description:
          "Lay clean towels or sheets. Wash hands thoroughly. Gather clean towels, string or shoelace, and a blanket for the baby.",
        duration_seconds: 60,
      },
      {
        order: 3,
        title: "Support Delivery",
        description:
          "Let the mother push with contractions. Support (don't pull) the baby's head as it emerges. Check for cord around neck — if present, gently slip it over the head.",
        warning: "Do NOT pull on the baby. Do NOT pull on the umbilical cord.",
      },
      {
        order: 4,
        title: "Care for Newborn",
        description:
          "Hold baby securely, head slightly lower than body. Wipe mouth and nose gently. Rub back to stimulate breathing. The baby should cry within seconds.",
        duration_seconds: 30,
      },
      {
        order: 5,
        title: "Keep Baby Warm",
        description:
          "Place baby skin-to-skin on mother's chest. Cover both with clean blanket. The baby loses heat extremely fast.",
      },
      {
        order: 6,
        title: "Handle Cord and Placenta",
        description:
          "Do NOT cut the cord unless help is far away. If needed, tie cord in two places (15cm and 20cm from baby) and cut between. Placenta may deliver 5-30 minutes later — do NOT pull on it.",
      },
    ],
    what_not_to_do: [
      "Do NOT pull on the baby during delivery",
      "Do NOT pull on the umbilical cord",
      "Do NOT cut the cord unless absolutely necessary",
      "Do NOT delay calling EMS",
      "Do NOT try to delay the delivery — let it happen naturally",
    ],
    escalation_triggers: [
      {
        condition: "Baby not breathing after 1 minute",
        action:
          "Stimulate by rubbing back, flick soles of feet. Begin infant CPR if no response.",
        urgency: "critical",
      },
      {
        condition: "Excessive maternal bleeding after delivery",
        action:
          "Massage uterus (firm belly), put baby to breast, call 112 urgently",
        urgency: "critical",
      },
      {
        condition: "Cord around neck that cannot be slipped over",
        action: "Clamp cord in two places and cut between them",
        urgency: "critical",
      },
    ],
    tags: ["birth", "labor", "delivery", "pregnancy", "baby", "newborn"],
    version: 1,
    is_active: true,
  },

  // ── DISASTER ──────────────────────────────────────
  {
    id: "earthquake-response",
    name: "Earthquake Response",
    group: "disaster",
    icon: "Mountain",
    severity: "high",
    description:
      "Earthquake safety — Drop, Cover, Hold On. Post-quake triage and evacuation.",
    overview:
      "Earthquakes strike without warning. The greatest danger is from falling objects and structural collapse. The internationally recommended response is Drop, Cover, and Hold On. After shaking stops, be prepared for aftershocks and assess injuries. Secondary hazards include gas leaks, fires, and tsunami (coastal areas).",
    signs_and_symptoms: [
      "Ground shaking violently",
      "Objects falling from shelves",
      "Windows breaking",
      "Walls or ceiling cracking",
      "Power outage",
      "Sound of rumbling or crashing",
    ],
    steps: [
      {
        order: 1,
        title: "DROP, COVER, HOLD ON",
        description:
          "DROP to hands and knees. Take COVER under sturdy desk/table. HOLD ON to furniture leg. If no cover available, crouch next to interior wall and protect head with arms.",
        warning:
          "Do NOT run outside during shaking — falling debris is the #1 cause of injury.",
        duration_seconds: 30,
      },
      {
        order: 2,
        title: "When Shaking Stops",
        description:
          "Wait 60 seconds after shaking stops. Expect aftershocks. Check yourself and others for injuries.",
        duration_seconds: 60,
      },
      {
        order: 3,
        title: "Assess Immediate Dangers",
        description:
          "Check for gas leaks (smell), fires, structural damage. If gas smell detected, open windows and leave the building. Do NOT use matches or lighters.",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "Evacuate if Necessary",
        description:
          "If building is damaged, evacuate calmly using stairs (not elevators). Move to an open area away from buildings, power lines, and trees.",
      },
      {
        order: 5,
        title: "Treat Injuries",
        description:
          "Apply first-aid to injuries using available supplies. Prioritize life-threatening injuries (severe bleeding, not breathing). Help trapped individuals if safe to do so.",
      },
      {
        order: 6,
        title: "Communicate and Plan",
        description:
          "Use text messages (conserves network). Check in with family using predetermined meeting point. Listen to emergency broadcasts for instructions.",
      },
    ],
    what_not_to_do: [
      "Do NOT run outside during shaking",
      "Do NOT stand in doorways (outdated advice)",
      "Do NOT use elevators",
      "Do NOT use open flames if gas leak suspected",
      "Do NOT re-enter damaged building",
    ],
    escalation_triggers: [
      {
        condition: "Building structural collapse with trapped persons",
        action:
          "Call emergency services, mark location, do NOT enter unstable structure",
        urgency: "critical",
      },
      {
        condition: "Gas leak detected",
        action:
          "Evacuate immediately, do NOT use electrical switches, call gas company",
        urgency: "critical",
      },
      {
        condition: "Coastal area — tsunami warning",
        action:
          "Move to high ground immediately (30m+), do NOT wait for official warning",
        urgency: "critical",
      },
    ],
    tags: [
      "earthquake",
      "seismic",
      "disaster",
      "evacuation",
      "aftershock",
      "drop cover hold",
    ],
    version: 1,
    is_active: true,
  },

  // ══════════════════════════════════════════════════
  // PHASE 5 — 90 ADDITIONAL CATEGORIES (11–100)
  // ══════════════════════════════════════════════════

  // ── CARDIAC (2–10) ────────────────────────────────
  {
    id: "heart-attack",
    name: "Heart Attack",
    group: "cardiac",
    icon: "HeartCrack",
    severity: "critical",
    description:
      "Blocked blood flow to heart muscle — urgent medical emergency.",
    overview:
      "A heart attack (myocardial infarction) occurs when a coronary artery becomes blocked, depriving heart muscle of oxygen. Unlike cardiac arrest, the heart usually continues beating but damage increases every minute without treatment.",
    signs_and_symptoms: [
      "Chest pain or pressure lasting >5 minutes",
      "Pain radiating to left arm, jaw, or back",
      "Shortness of breath",
      "Cold sweats and nausea",
      "Lightheadedness or dizziness",
      "Sense of impending doom",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Services",
        description: "Dial 112/108 immediately. State suspected heart attack.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Help Patient Sit Down",
        description:
          "Assist into a comfortable sitting position, knees bent. Loosen tight clothing.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Give Aspirin If Available",
        description:
          "Have patient chew one 325mg aspirin (NOT swallow whole). Skip if allergic.",
        warning: "Do NOT give aspirin to anyone under 16.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Give Nitroglycerin If Prescribed",
        description:
          "If patient has prescribed nitroglycerin, help them take it as directed. One tablet under the tongue.",
        duration_seconds: 30,
      },
      {
        order: 5,
        title: "Monitor and Reassure",
        description:
          "Keep patient calm. Monitor breathing and consciousness. Be ready to start CPR if they become unresponsive.",
        duration_seconds: 300,
      },
      {
        order: 6,
        title: "Prepare for CPR",
        description:
          "If patient stops breathing or loses consciousness, begin CPR immediately — 30 compressions : 2 breaths.",
        duration_seconds: 120,
      },
    ],
    what_not_to_do: [
      "Do NOT let patient walk or exert themselves",
      "Do NOT ignore symptoms hoping they pass",
      "Do NOT give aspirin if allergic or under 16",
      "Do NOT delay calling emergency services",
    ],
    escalation_triggers: [
      {
        condition: "Chest pain worsens or patient loses consciousness",
        action: "Begin CPR immediately",
        urgency: "critical",
      },
      {
        condition: "Symptoms last >10 minutes despite aspirin",
        action: "Urgently update emergency dispatcher",
        urgency: "critical",
      },
    ],
    tags: [
      "heart attack",
      "myocardial infarction",
      "chest pain",
      "coronary",
      "aspirin",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "angina-attack",
    name: "Angina Attack",
    group: "cardiac",
    icon: "Heart",
    severity: "high",
    description: "Temporary chest pain from reduced blood flow to the heart.",
    overview:
      "Angina is chest pain caused by reduced blood supply to the heart, usually during exertion or stress. It typically resolves with rest and medication but can signal an impending heart attack.",
    signs_and_symptoms: [
      "Squeezing or pressure in chest",
      "Pain during physical activity or stress",
      "Pain that eases with rest",
      "Shortness of breath",
      "Pain lasting 1–5 minutes typically",
    ],
    steps: [
      {
        order: 1,
        title: "Stop Activity Immediately",
        description:
          "Have the person stop all physical activity and sit or lie down in a comfortable position.",
        duration_seconds: 10,
      },
      {
        order: 2,
        title: "Administer Nitroglycerin",
        description:
          "If prescribed, give one nitroglycerin tablet under the tongue. Wait 5 minutes.",
        duration_seconds: 300,
      },
      {
        order: 3,
        title: "Second Dose If Needed",
        description:
          "If pain persists after 5 minutes, give a second dose. Maximum 3 doses in 15 minutes.",
        duration_seconds: 300,
      },
      {
        order: 4,
        title: "Call Emergency If Pain Persists",
        description:
          "If pain continues after 3 doses or 15 minutes — call 112. This may be a heart attack.",
        duration_seconds: 15,
      },
    ],
    what_not_to_do: [
      "Do NOT exceed 3 nitroglycerin doses",
      "Do NOT ignore recurring episodes",
      "Do NOT allow continued exertion",
    ],
    escalation_triggers: [
      {
        condition: "Pain lasts >15 minutes or unrelieved by nitroglycerin",
        action: "Treat as heart attack — call emergency",
        urgency: "critical",
      },
    ],
    tags: ["angina", "chest pain", "nitroglycerin", "heart", "exertion"],
    version: 1,
    is_active: true,
  },
  {
    id: "arrhythmia-emergency",
    name: "Arrhythmia Emergency",
    group: "cardiac",
    icon: "Activity",
    severity: "high",
    description:
      "Dangerously irregular heartbeat requiring immediate attention.",
    overview:
      "Cardiac arrhythmias are abnormal heart rhythms that can range from harmless palpitations to life-threatening conditions like ventricular fibrillation. Sudden onset of rapid, slow, or irregular heartbeat with symptoms requires urgent evaluation.",
    signs_and_symptoms: [
      "Rapid or pounding heartbeat",
      "Fluttering sensation in chest",
      "Dizziness or lightheadedness",
      "Fainting or near-fainting",
      "Chest discomfort",
      "Shortness of breath",
    ],
    steps: [
      {
        order: 1,
        title: "Have Person Sit or Lie Down",
        description:
          "Position them safely in case of fainting. Lower head if dizzy.",
        duration_seconds: 10,
      },
      {
        order: 2,
        title: "Try Vagal Maneuvers",
        description:
          "Bear down as if having a bowel movement, or splash cold water on face. This can reset heart rhythm.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Call Emergency Services",
        description:
          "If symptoms persist >2 minutes or person feels faint, call 112.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Monitor Continuously",
        description:
          "Track pulse rate and regularity. Watch for loss of consciousness. Be ready for CPR.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT give caffeine",
      "Do NOT let person exert themselves",
      "Do NOT delay calling if person faints",
    ],
    escalation_triggers: [
      {
        condition: "Person loses consciousness",
        action: "Check pulse — begin CPR if no pulse",
        urgency: "critical",
      },
      {
        condition: "Heart rate >150 or <40 bpm",
        action: "Immediate emergency transport",
        urgency: "critical",
      },
    ],
    tags: [
      "arrhythmia",
      "irregular heartbeat",
      "palpitations",
      "tachycardia",
      "bradycardia",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "hypertensive-crisis",
    name: "Hypertensive Crisis",
    group: "cardiac",
    icon: "Gauge",
    severity: "critical",
    description:
      "Dangerously high blood pressure (>180/120 mmHg) with organ damage risk.",
    overview:
      "A hypertensive crisis occurs when blood pressure spikes to dangerously high levels, risking stroke, heart attack, kidney failure, or aortic dissection. It requires immediate medical intervention.",
    signs_and_symptoms: [
      "Severe headache",
      "Blurred vision or vision changes",
      "Chest pain",
      "Nausea and vomiting",
      "Nosebleed",
      "Anxiety and confusion",
      "Blood pressure >180/120 mmHg",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Services",
        description:
          "Dial 112 immediately. State suspected hypertensive emergency.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Position the Person",
        description:
          "Sit them upright with back supported. Elevate head to reduce intracranial pressure.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Administer Prescribed Medication",
        description:
          "If person has prescribed antihypertensive, help them take it. Do NOT give someone else's medication.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Keep Calm and Monitor",
        description:
          "Reduce stimulation — dim lights, speak calmly. Monitor consciousness and symptoms.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT give unprescribed blood pressure medication",
      "Do NOT let person lie flat",
      "Do NOT ignore sudden severe headache with high BP",
    ],
    escalation_triggers: [
      {
        condition:
          "Signs of stroke (face droop, arm weakness, speech difficulty)",
        action: "Emergency stroke protocol",
        urgency: "critical",
      },
      {
        condition: "Chest pain develops",
        action: "Treat as potential heart attack simultaneously",
        urgency: "critical",
      },
    ],
    tags: [
      "hypertension",
      "blood pressure",
      "crisis",
      "stroke risk",
      "headache",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "aed-usage",
    name: "AED / Defibrillator Use",
    group: "cardiac",
    icon: "Zap",
    severity: "critical",
    description:
      "How to use an Automated External Defibrillator in cardiac emergency.",
    overview:
      "An AED analyzes heart rhythm and delivers an electric shock to restore normal rhythm during cardiac arrest. AEDs are designed for use by untrained bystanders and provide voice instructions.",
    signs_and_symptoms: [
      "Person is unresponsive",
      "No normal breathing",
      "No pulse detected",
      "Cardiac arrest confirmed",
    ],
    steps: [
      {
        order: 1,
        title: "Confirm Cardiac Arrest",
        description:
          "Verify no pulse and no breathing. Call 112 and begin CPR while AED is retrieved.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Turn On AED",
        description:
          "Press the power button. The AED will give voice prompts. Follow ALL instructions.",
        duration_seconds: 5,
      },
      {
        order: 3,
        title: "Attach Pads",
        description:
          "Expose bare chest. Peel pad backing and place: one pad upper-right chest, one pad lower-left ribs. Ensure good contact.",
        warning: "Remove any medication patches. Dry the chest if wet.",
        duration_seconds: 20,
      },
      {
        order: 4,
        title: "Clear and Analyze",
        description:
          "Ensure NO ONE is touching the patient. Press 'analyze' if required. AED will check rhythm.",
        duration_seconds: 15,
      },
      {
        order: 5,
        title: "Deliver Shock If Advised",
        description:
          "If AED says 'shock advised', ensure everyone is clear. Press the shock button firmly.",
        warning: "Shout 'CLEAR!' and visually confirm no one touches patient.",
        duration_seconds: 5,
      },
      {
        order: 6,
        title: "Resume CPR Immediately",
        description:
          "Immediately resume CPR for 2 minutes after shock. AED will re-analyze automatically.",
        duration_seconds: 120,
      },
    ],
    what_not_to_do: [
      "Do NOT use AED in water or on wet surface",
      "Do NOT place pads over pacemaker",
      "Do NOT touch patient during analysis or shock",
      "Do NOT remove pads once placed",
    ],
    escalation_triggers: [
      {
        condition: "AED says 'no shock advised' but patient still unresponsive",
        action: "Continue CPR — do NOT stop",
        urgency: "critical",
      },
    ],
    tags: ["aed", "defibrillator", "cardiac arrest", "shock", "cpr"],
    version: 1,
    is_active: true,
  },
  {
    id: "congestive-heart-failure",
    name: "Heart Failure Exacerbation",
    group: "cardiac",
    icon: "HeartOff",
    severity: "high",
    description:
      "Acute worsening of chronic heart failure — fluid buildup in lungs.",
    overview:
      "Acute decompensated heart failure occurs when the heart cannot pump effectively, causing fluid backup in the lungs and body. It presents as sudden severe breathlessness, often at night.",
    signs_and_symptoms: [
      "Severe shortness of breath",
      "Inability to lie flat",
      "Frothy or pink-tinged sputum",
      "Swollen ankles and legs",
      "Rapid weight gain",
      "Rapid heart rate",
      "Anxiety and restlessness",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Services",
        description:
          "Dial 112. Describe difficulty breathing and heart failure history.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Sit Upright",
        description:
          "Help person sit bolt upright with legs dangling over bed edge. This reduces fluid return to the heart.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Give Prescribed Medications",
        description:
          "If person has prescribed diuretics or nitroglycerin, help them take it.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Provide Supplemental Oxygen",
        description:
          "If home oxygen is available, apply at prescribed rate. Open windows for fresh air.",
        duration_seconds: 30,
      },
      {
        order: 5,
        title: "Monitor Breathing",
        description:
          "Watch respiratory rate and effort. Keep patient calm. Be ready for CPR.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT let patient lie flat",
      "Do NOT give excessive fluids",
      "Do NOT ignore sudden weight gain (>1kg/day)",
    ],
    escalation_triggers: [
      {
        condition: "Breathing worsens rapidly or lips turn blue",
        action: "Urgently update dispatcher — critical oxygen need",
        urgency: "critical",
      },
    ],
    tags: [
      "heart failure",
      "CHF",
      "breathlessness",
      "fluid",
      "edema",
      "pulmonary",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "pulmonary-embolism",
    name: "Pulmonary Embolism",
    group: "cardiac",
    icon: "Wind",
    severity: "critical",
    description:
      "Blood clot in lung artery — sudden breathlessness and chest pain.",
    overview:
      "A pulmonary embolism occurs when a blood clot (usually from deep leg veins) travels to the lungs, blocking blood flow. It can be rapidly fatal without treatment. Risk factors include prolonged immobility, surgery, and certain medications.",
    signs_and_symptoms: [
      "Sudden shortness of breath",
      "Sharp chest pain worse with breathing",
      "Rapid heart rate",
      "Coughing up blood",
      "Leg swelling or pain (DVT signs)",
      "Lightheadedness or fainting",
      "Bluish skin",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Immediately",
        description:
          "Dial 112. State suspected pulmonary embolism. This is life-threatening.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Position for Comfort",
        description:
          "Help person sit upright or in position of most comfort. Do NOT let them walk.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Provide Oxygen If Available",
        description:
          "Apply supplemental oxygen if available. Open windows for fresh air.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Monitor Vital Signs",
        description:
          "Track breathing, heart rate, consciousness. Keep patient calm and still.",
        duration_seconds: 300,
      },
      {
        order: 5,
        title: "Prepare for CPR",
        description:
          "If person becomes unresponsive and stops breathing, begin CPR immediately.",
        duration_seconds: 120,
      },
    ],
    what_not_to_do: [
      "Do NOT let patient walk or move",
      "Do NOT massage affected leg",
      "Do NOT delay emergency call",
    ],
    escalation_triggers: [
      {
        condition: "Patient becomes unresponsive",
        action: "Begin CPR immediately",
        urgency: "critical",
      },
      {
        condition: "Coughing up significant blood",
        action: "Position on affected side, urgent update to dispatch",
        urgency: "critical",
      },
    ],
    tags: [
      "pulmonary embolism",
      "blood clot",
      "PE",
      "DVT",
      "chest pain",
      "breathless",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "cardiac-tamponade",
    name: "Cardiac Tamponade",
    group: "cardiac",
    icon: "ShieldAlert",
    severity: "critical",
    description:
      "Fluid around heart compresses it — life-threatening emergency.",
    overview:
      "Cardiac tamponade occurs when fluid accumulates in the pericardial sac surrounding the heart, compressing it and preventing proper filling. It can occur from trauma, infection, or cancer. Without emergency drainage, it is fatal.",
    signs_and_symptoms: [
      "Beck's triad: low BP, distended neck veins, muffled heart sounds",
      "Rapid heart rate",
      "Shortness of breath",
      "Chest pain",
      "Anxiety and restlessness",
      "Faintness or dizziness",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Immediately",
        description:
          "Dial 112. This requires hospital intervention — pericardiocentesis.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Position Upright",
        description:
          "Sit person upright leaning slightly forward. This may ease breathing.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Keep Patient Calm",
        description:
          "Reassure them. Reduce anxiety as stress worsens the condition.",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "Monitor for Cardiac Arrest",
        description:
          "Watch for loss of consciousness. Be prepared to start CPR if pulse is lost.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT let patient lie flat",
      "Do NOT give fluids by mouth",
      "Do NOT attempt to treat in the field — hospital only",
    ],
    escalation_triggers: [
      {
        condition: "Patient loses consciousness",
        action: "Begin CPR, update dispatch as critical",
        urgency: "critical",
      },
    ],
    tags: ["tamponade", "pericardial", "fluid", "compression", "beck triad"],
    version: 1,
    is_active: true,
  },
  {
    id: "sudden-cardiac-death-athletes",
    name: "Sudden Cardiac Event in Athletes",
    group: "cardiac",
    icon: "HeartPulse",
    severity: "critical",
    description:
      "Sudden collapse during sports — often young, apparently healthy person.",
    overview:
      "Sudden cardiac death in athletes is usually caused by undiagnosed structural heart conditions (hypertrophic cardiomyopathy, anomalous coronary arteries) or arrhythmias. Rapid AED use is critical — survival drops 10% per minute without defibrillation.",
    signs_and_symptoms: [
      "Sudden collapse during exercise",
      "No response to voice/touch",
      "No normal breathing",
      "No pulse",
      "May have complained of chest pain or dizziness before collapse",
    ],
    steps: [
      {
        order: 1,
        title: "Call for Help and AED",
        description:
          "Shout for help. Send someone to call 112 and retrieve nearest AED.",
        duration_seconds: 10,
      },
      {
        order: 2,
        title: "Begin CPR Immediately",
        description:
          "Start chest compressions — hard and fast, 100-120/min, 5-6cm deep on center of chest.",
        duration_seconds: 120,
        illustration_key: "cpr_compressions",
      },
      {
        order: 3,
        title: "Use AED ASAP",
        description:
          "Apply AED pads, follow voice instructions. Deliver shock if advised. Resume CPR immediately after.",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "Continue Until Help Arrives",
        description:
          "Alternate 30:2 compressions:breaths. Switch rescuers every 2 min. Do NOT stop.",
        duration_seconds: 600,
      },
    ],
    what_not_to_do: [
      "Do NOT assume it's just a faint — check pulse",
      "Do NOT delay CPR to wait for ambulance",
      "Do NOT move patient unless unsafe location",
      "Do NOT stop CPR even if ribs crack",
    ],
    escalation_triggers: [
      {
        condition: "No AED available within 2 minutes",
        action: "Continue high-quality CPR without interruption",
        urgency: "critical",
      },
    ],
    tags: [
      "athlete",
      "sports",
      "sudden death",
      "young",
      "cpr",
      "aed",
      "exercise",
    ],
    version: 1,
    is_active: true,
  },

  // ── TRAUMA (2–10) ────────────────────────────────
  {
    id: "fracture-open",
    name: "Open / Compound Fracture",
    group: "trauma",
    icon: "Bone",
    severity: "critical",
    description:
      "Broken bone protruding through skin — high infection and bleeding risk.",
    overview:
      "An open fracture occurs when a broken bone pierces the skin surface, creating extreme infection risk and significant blood loss potential. Requires surgical treatment.",
    signs_and_symptoms: [
      "Bone visible through wound",
      "Severe pain",
      "Deformity of limb",
      "Significant bleeding",
      "Inability to move affected area",
      "Swelling and bruising",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Services",
        description: "Dial 112. Open fractures require hospital surgery.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Control Bleeding",
        description:
          "Apply gentle pressure around (NOT on) the wound. Do NOT push bone back.",
        warning: "NEVER push exposed bone back under skin.",
        duration_seconds: 60,
      },
      {
        order: 3,
        title: "Cover the Wound",
        description:
          "Cover exposed bone and wound with sterile gauze or clean damp cloth.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Immobilize the Limb",
        description:
          "Splint above and below fracture site. Pad well. Do NOT straighten.",
        duration_seconds: 120,
      },
      {
        order: 5,
        title: "Treat for Shock",
        description:
          "Keep patient warm with blankets. Elevate legs if no spinal injury.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT push bone back in",
      "Do NOT try to realign the fracture",
      "Do NOT wash the wound with water",
      "Do NOT remove embedded objects",
    ],
    escalation_triggers: [
      {
        condition: "Bleeding cannot be controlled",
        action: "Apply tourniquet above wound",
        urgency: "critical",
      },
      {
        condition: "Loss of pulse below fracture site",
        action: "Urgent vascular emergency",
        urgency: "critical",
      },
    ],
    tags: [
      "fracture",
      "open fracture",
      "compound",
      "bone",
      "broken bone",
      "splint",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "spinal-injury",
    name: "Spinal Cord Injury",
    group: "trauma",
    icon: "AlertTriangle",
    severity: "critical",
    description:
      "Suspected spine damage — movement can cause permanent paralysis.",
    overview:
      "Spinal cord injury can result from falls, vehicle accidents, or sports. Improper handling can convert a recoverable injury into permanent paralysis. Absolute immobilization is essential.",
    signs_and_symptoms: [
      "Pain in neck or back after trauma",
      "Numbness or tingling in limbs",
      "Weakness or inability to move arms/legs",
      "Loss of bladder/bowel control",
      "Difficulty breathing",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Services",
        description: "Dial 112. State suspected spinal injury.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "DO NOT MOVE the Patient",
        description: "Keep absolutely still. Hold head in position found.",
        warning: "Moving can cause permanent paralysis.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Stabilize Head and Neck",
        description:
          "Manually hold head and neck in alignment. Use rolled towels on either side.",
        duration_seconds: 120,
      },
      {
        order: 4,
        title: "Monitor Breathing",
        description:
          "If they stop breathing, use jaw-thrust only — do NOT tilt head back.",
        duration_seconds: 300,
      },
      {
        order: 5,
        title: "Treat Other Injuries",
        description:
          "Control bleeding, treat for shock — all WITHOUT moving the spine.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT move or roll the patient",
      "Do NOT remove helmet",
      "Do NOT tilt head back",
      "Do NOT let patient sit up",
    ],
    escalation_triggers: [
      {
        condition: "Patient stops breathing",
        action: "Jaw-thrust airway only",
        urgency: "critical",
      },
    ],
    tags: [
      "spine",
      "spinal cord",
      "paralysis",
      "neck injury",
      "back injury",
      "immobilize",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "head-injury-concussion",
    name: "Head Injury / Concussion",
    group: "trauma",
    icon: "Brain",
    severity: "high",
    description:
      "Blow to head with potential brain injury — monitor for danger signs.",
    overview:
      "Head injuries range from mild concussions to life-threatening brain bleeds. Even minor head trauma can develop into dangerous intracranial bleeding hours later.",
    signs_and_symptoms: [
      "Headache",
      "Confusion",
      "Dizziness",
      "Nausea or vomiting",
      "Brief loss of consciousness",
      "Memory loss",
      "Blurred vision",
      "Unequal pupils (DANGER)",
    ],
    steps: [
      {
        order: 1,
        title: "Keep Person Still",
        description: "Have them sit or lie down with head slightly elevated.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Check Consciousness",
        description: "Ask: Name? Date? What happened? Note any confusion.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Apply Cold Compress",
        description:
          "Ice pack wrapped in cloth to swelling. 20 min on, 20 off.",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "Monitor for Red Flags",
        description:
          "Watch for: worsening headache, repeated vomiting, seizures, unequal pupils, clear fluid from nose/ears.",
        warning: "Any red flag = call emergency immediately.",
        duration_seconds: 600,
      },
    ],
    what_not_to_do: [
      "Do NOT give aspirin or blood thinners",
      "Do NOT let them return to sports same day",
      "Do NOT leave alone for 24 hours",
    ],
    escalation_triggers: [
      {
        condition: "Vomiting >2 times, unequal pupils, or seizure",
        action: "Emergency — possible intracranial bleed",
        urgency: "critical",
      },
    ],
    tags: ["head injury", "concussion", "brain", "skull", "TBI", "fall"],
    version: 1,
    is_active: true,
  },
  {
    id: "tourniquet-application",
    name: "Tourniquet Application",
    group: "trauma",
    icon: "CircleDot",
    severity: "critical",
    description: "Life-saving technique for uncontrollable limb bleeding.",
    overview:
      "A tourniquet stops catastrophic limb bleeding when direct pressure fails. Modern evidence shows they are safe for hours.",
    signs_and_symptoms: [
      "Spurting bleeding from limb",
      "Blood pooling rapidly",
      "Direct pressure failing",
      "Traumatic amputation",
    ],
    steps: [
      {
        order: 1,
        title: "Confirm Need",
        description:
          "Bleeding is severe and uncontrollable with direct pressure.",
        duration_seconds: 10,
      },
      {
        order: 2,
        title: "Place High on Limb",
        description: "Apply 5-7cm above wound — NEVER over a joint.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "Tighten Until Bleeding Stops",
        description:
          "Twist windlass until bleeding stops completely. It WILL be painful.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Secure and Note Time",
        description:
          "Lock windlass. Write application time on tourniquet or forehead.",
        duration_seconds: 15,
      },
    ],
    what_not_to_do: [
      "Do NOT place over joints",
      "Do NOT remove once applied",
      "Do NOT use wire or string",
      "Do NOT apply loosely",
    ],
    escalation_triggers: [
      {
        condition: "Tourniquet on >2 hours",
        action: "Update EMS — limb viability concern",
        urgency: "high",
      },
    ],
    tags: ["tourniquet", "bleeding", "hemorrhage", "amputation", "trauma"],
    version: 1,
    is_active: true,
  },
  {
    id: "penetrating-chest-wound",
    name: "Penetrating Chest Wound",
    group: "trauma",
    icon: "Target",
    severity: "critical",
    description: "Stab or puncture wound to chest — risk of collapsed lung.",
    overview:
      "A penetrating chest wound can cause pneumothorax (collapsed lung). A sucking wound that bubbles needs immediate sealing on THREE sides.",
    signs_and_symptoms: [
      "Wound that bubbles or hisses",
      "Severe chest pain",
      "Difficulty breathing",
      "Coughing up blood",
      "Blue skin",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description: "Dial 112. State penetrating chest wound.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Seal the Wound",
        description:
          "Cover with plastic wrap, tape on THREE sides only — leave bottom open.",
        warning: "Taping all 4 sides can cause tension pneumothorax (fatal).",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Position Patient",
        description: "Sit upright leaning toward injured side.",
        duration_seconds: 10,
      },
      {
        order: 4,
        title: "Monitor Breathing",
        description: "Watch for worsening. Be ready for CPR.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT remove embedded objects",
      "Do NOT tape all 4 sides",
      "Do NOT let patient lie flat",
    ],
    escalation_triggers: [
      {
        condition: "Neck veins distending, breathing worsening",
        action: "Tension pneumothorax — lift seal briefly",
        urgency: "critical",
      },
    ],
    tags: ["chest wound", "pneumothorax", "stab", "penetrating", "lung"],
    version: 1,
    is_active: true,
  },
  {
    id: "crush-injury",
    name: "Crush Injury",
    group: "trauma",
    icon: "Construction",
    severity: "critical",
    description:
      "Body part trapped under heavy object — lethal toxin release risk.",
    overview:
      "When freed after >15min, accumulated toxins flood the bloodstream causing cardiac arrest. Do NOT free without medical guidance if trapped >15 minutes.",
    signs_and_symptoms: [
      "Limb trapped under heavy object",
      "Pain and numbness",
      "Swelling when released",
      "Dark urine after release",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency FIRST",
        description: "Dial 112 BEFORE freeing. State entrapment time.",
        warning: "Do NOT free patient trapped >15min without EMS guidance.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "If Trapped <15min",
        description: "Remove object quickly. Apply tourniquet immediately.",
        duration_seconds: 60,
      },
      {
        order: 3,
        title: "If Trapped >15min",
        description:
          "WAIT for medical team. They need IV fluids before release.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Keep Hydrated",
        description: "Give water if conscious and no abdominal injury.",
        duration_seconds: 60,
      },
    ],
    what_not_to_do: [
      "Do NOT free after >15min without EMS",
      "Do NOT ignore dark urine",
      "Do NOT apply heat to crushed area",
    ],
    escalation_triggers: [
      {
        condition: "Cardiac symptoms after release",
        action: "Crush syndrome — critical transport",
        urgency: "critical",
      },
    ],
    tags: ["crush", "entrapment", "rhabdomyolysis", "building collapse"],
    version: 1,
    is_active: true,
  },
  {
    id: "amputation-traumatic",
    name: "Traumatic Amputation",
    group: "trauma",
    icon: "Scissors",
    severity: "critical",
    description:
      "Limb or digit severed — control bleeding, preserve part for reattachment.",
    overview:
      "Controlling bleeding, preserving the amputated part correctly (wrap in damp cloth, seal in bag, place on ice), and rapid transport give best reattachment chances.",
    signs_and_symptoms: [
      "Part severed",
      "Severe bleeding from stump",
      "Severe pain or shock",
      "Pale clammy skin",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description: "Dial 112. Rapid transport needed.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Control Stump Bleeding",
        description: "Direct pressure with thick pad. Tourniquet if spurting.",
        duration_seconds: 60,
      },
      {
        order: 3,
        title: "Preserve Amputated Part",
        description:
          "Wrap in damp cloth → sealed bag → on ice. NOT directly on ice.",
        warning: "Do NOT wash the part or place directly in water.",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "Treat for Shock",
        description: "Lay down, elevate legs, keep warm.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT place part directly on ice",
      "Do NOT wash stump",
      "Do NOT try to reattach",
    ],
    escalation_triggers: [
      {
        condition: "Uncontrollable stump bleeding",
        action: "Apply tourniquet, note time",
        urgency: "critical",
      },
    ],
    tags: ["amputation", "severed", "reattachment", "tourniquet", "digit"],
    version: 1,
    is_active: true,
  },
  {
    id: "abdominal-wound",
    name: "Abdominal Wound / Evisceration",
    group: "trauma",
    icon: "AlertOctagon",
    severity: "critical",
    description:
      "Open abdominal wound with organ exposure — do NOT push organs back.",
    overview:
      "When intestines or organs protrude, keep them moist and covered. Never attempt to push them back. Surgical emergency.",
    signs_and_symptoms: [
      "Open abdominal wound",
      "Organs visible or protruding",
      "Severe pain",
      "Signs of shock",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description: "Dial 112. State abdominal evisceration.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Do NOT Push Organs Back",
        description: "Never attempt to push organs back inside.",
        duration_seconds: 5,
      },
      {
        order: 3,
        title: "Cover with Moist Dressing",
        description:
          "Saline-soaked gauze over organs, then plastic wrap to retain moisture.",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "Position with Knees Bent",
        description: "Lay flat, knees bent up to reduce abdominal tension.",
        duration_seconds: 15,
      },
    ],
    what_not_to_do: [
      "Do NOT push organs back in",
      "Do NOT give food or water",
      "Do NOT apply pressure on organs",
    ],
    escalation_triggers: [
      {
        condition: "Increasing abdominal distension",
        action: "Internal bleeding — fastest transport",
        urgency: "critical",
      },
    ],
    tags: ["abdominal", "evisceration", "organs", "stab wound"],
    version: 1,
    is_active: true,
  },
  {
    id: "eye-injury",
    name: "Eye Injury / Foreign Body",
    group: "trauma",
    icon: "Eye",
    severity: "high",
    description:
      "Trauma or foreign object in eye — protect eye, prevent rubbing.",
    overview:
      "Never rub an injured eye, never remove embedded objects. Flush surface particles with water, cover embedded objects with a cup.",
    signs_and_symptoms: [
      "Eye pain",
      "Tearing and redness",
      "Blurred vision",
      "Visible foreign object",
      "Irregular pupil",
    ],
    steps: [
      {
        order: 1,
        title: "Assess Injury Type",
        description: "Surface particle vs embedded object vs chemical splash.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Surface Particles",
        description: "Flush with clean water for 15 minutes.",
        duration_seconds: 300,
      },
      {
        order: 3,
        title: "Embedded Objects",
        description: "Do NOT remove. Cover with cup, cover BOTH eyes.",
        warning: "NEVER pull out embedded objects.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Chemical Splash",
        description: "Flush immediately for 20+ minutes.",
        duration_seconds: 1200,
      },
    ],
    what_not_to_do: [
      "Do NOT rub the eye",
      "Do NOT remove embedded objects",
      "Do NOT apply pressure to injured eye",
    ],
    escalation_triggers: [
      {
        condition: "Complete loss of vision",
        action: "Cover both eyes, urgent transport",
        urgency: "critical",
      },
    ],
    tags: ["eye", "foreign body", "chemical burn", "vision", "cornea"],
    version: 1,
    is_active: true,
  },

  // ── RESPIRATORY (2–10) ────────────────────────────
  {
    id: "asthma-attack",
    name: "Severe Asthma Attack",
    group: "respiratory",
    icon: "Wind",
    severity: "critical",
    description:
      "Life-threatening bronchospasm — airways close, breathing fails.",
    overview:
      "Status asthmaticus is a severe asthma attack unresponsive to initial treatment. The airways narrow severely, making breathing increasingly difficult. Without intervention, respiratory failure and death can occur.",
    signs_and_symptoms: [
      "Severe wheezing or silent chest",
      "Extreme difficulty breathing",
      "Cannot speak full sentences",
      "Using neck/shoulder muscles to breathe",
      "Blue lips or fingertips",
      "Anxiety and panic",
      "Hunched-over tripod position",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description:
          "Dial 112 if inhaler not working after 2 puffs or symptoms severe.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Help Use Inhaler",
        description:
          "Help patient use rescue inhaler (blue/salbutamol). 4-6 puffs with spacer. Wait 4 min.",
        duration_seconds: 240,
      },
      {
        order: 3,
        title: "Sit Upright",
        description:
          "Lean forward with hands on knees (tripod position). Never lay flat.",
        duration_seconds: 10,
      },
      {
        order: 4,
        title: "Pursed Lip Breathing",
        description:
          "Coach slow breathing: in through nose (2 sec), out through pursed lips (4 sec).",
        duration_seconds: 120,
      },
      {
        order: 5,
        title: "Repeat Inhaler",
        description:
          "If no improvement, give 4 more puffs every 4 minutes. Max 10 puffs.",
        duration_seconds: 240,
      },
    ],
    what_not_to_do: [
      "Do NOT lay patient flat",
      "Do NOT give cold drinks",
      "Do NOT panic — it worsens breathing",
    ],
    escalation_triggers: [
      {
        condition: "Silent chest — no wheezing heard",
        action: "Critical — airways completely closed",
        urgency: "critical",
      },
      {
        condition: "Lips turning blue, becoming drowsy",
        action: "Respiratory failure imminent",
        urgency: "critical",
      },
    ],
    tags: ["asthma", "bronchospasm", "inhaler", "wheezing", "breathing"],
    version: 1,
    is_active: true,
  },
  {
    id: "anaphylaxis",
    name: "Anaphylaxis",
    group: "respiratory",
    icon: "AlertTriangle",
    severity: "critical",
    description:
      "Severe allergic reaction — throat swelling, breathing collapse.",
    overview:
      "Anaphylaxis is a rapid, severe allergic reaction affecting multiple body systems. Airway swelling can be fatal within minutes. Epinephrine (EpiPen) is the only life-saving treatment.",
    signs_and_symptoms: [
      "Throat swelling, difficulty swallowing",
      "Wheezing or stridor",
      "Widespread hives or rash",
      "Swollen face/lips/tongue",
      "Rapid heart rate, low BP",
      "Nausea/vomiting/diarrhea",
      "Dizziness or fainting",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description: "Dial 112 immediately. State anaphylaxis.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Give Epinephrine (EpiPen)",
        description:
          "Inject into outer thigh (through clothing is OK). Hold 10 seconds.",
        warning:
          "Do NOT delay epinephrine. It is the ONLY effective treatment.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "Position Patient",
        description:
          "Lay flat, elevate legs. If breathing difficulty, sit upright. If vomiting, recovery position.",
        duration_seconds: 10,
      },
      {
        order: 4,
        title: "Second Dose if Needed",
        description:
          "If no improvement in 5-15 minutes, give second EpiPen in other thigh.",
        duration_seconds: 300,
      },
      {
        order: 5,
        title: "Monitor",
        description:
          "Watch for breathing. Be ready for CPR. Symptoms can return (biphasic reaction).",
        duration_seconds: 600,
      },
    ],
    what_not_to_do: [
      "Do NOT delay epinephrine for antihistamines",
      "Do NOT let patient stand or walk",
      "Do NOT rely on antihistamines alone",
      "Do NOT leave patient alone for 4 hours",
    ],
    escalation_triggers: [
      {
        condition: "No EpiPen available and throat swelling",
        action: "Critical — airway closure imminent",
        urgency: "critical",
      },
    ],
    tags: [
      "anaphylaxis",
      "allergy",
      "epipen",
      "epinephrine",
      "hives",
      "throat swelling",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "hyperventilation",
    name: "Hyperventilation Syndrome",
    group: "respiratory",
    icon: "Waves",
    severity: "medium",
    description:
      "Rapid over-breathing from anxiety — tingling, dizziness, chest tightness.",
    overview:
      "Hyperventilation is usually triggered by anxiety/panic and causes excessive CO2 loss, leading to numbness, tingling, and lightheadedness. While distressing, it is rarely dangerous but must be differentiated from asthma or heart attack.",
    signs_and_symptoms: [
      "Rapid shallow breathing",
      "Tingling in hands, feet, lips",
      "Lightheadedness",
      "Chest tightness",
      "Carpopedal spasm (hand cramping)",
      "Anxiety and panic feeling",
    ],
    steps: [
      {
        order: 1,
        title: "Stay Calm and Reassure",
        description:
          "Speak softly and calmly. Tell them this will pass. Make eye contact.",
        duration_seconds: 30,
      },
      {
        order: 2,
        title: "Coach Slow Breathing",
        description:
          "Breathe with them: in for 4 seconds, hold 2, out for 6 seconds. Count aloud.",
        duration_seconds: 120,
      },
      {
        order: 3,
        title: "Cup Hands Over Mouth",
        description:
          "Have them breathe into cupped hands to rebreathe some CO2. Not a bag — hands only.",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "Remove Triggers",
        description: "Move to quiet, calm environment. Reduce stimulation.",
        duration_seconds: 60,
      },
    ],
    what_not_to_do: [
      "Do NOT use a paper bag (dangerous)",
      "Do NOT yell or tell them to 'just relax'",
      "Do NOT assume it's just anxiety without checking",
    ],
    escalation_triggers: [
      {
        condition: "Chest pain persists after breathing normalizes",
        action: "Evaluate for cardiac cause",
        urgency: "high",
      },
    ],
    tags: [
      "hyperventilation",
      "panic attack",
      "anxiety",
      "breathing",
      "tingling",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "pneumothorax",
    name: "Pneumothorax (Collapsed Lung)",
    group: "respiratory",
    icon: "CloudOff",
    severity: "critical",
    description: "Air leaks into chest cavity causing lung to collapse.",
    overview:
      "A pneumothorax occurs when air enters the space between the lung and chest wall, causing partial or complete lung collapse. Tension pneumothorax is immediately life-threatening.",
    signs_and_symptoms: [
      "Sudden sharp chest pain",
      "Shortness of breath",
      "Decreased breath sounds on one side",
      "Rapid heart rate",
      "Trachea deviation (tension pneumothorax)",
      "Neck vein distension",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description: "Dial 112. State suspected collapsed lung.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Position of Comfort",
        description: "Sit upright, leaning toward affected side.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Supplemental Oxygen",
        description: "Apply oxygen if available. Open windows for fresh air.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Monitor for Tension",
        description:
          "Watch for worsening: trachea shifting, neck veins bulging, severe distress.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT give positive pressure ventilation without training",
      "Do NOT let patient lie flat",
    ],
    escalation_triggers: [
      {
        condition: "Trachea deviating, BP dropping",
        action: "Tension pneumothorax — needle decompression needed",
        urgency: "critical",
      },
    ],
    tags: [
      "pneumothorax",
      "collapsed lung",
      "chest pain",
      "breathing",
      "tension",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "drowning-near",
    name: "Near Drowning",
    group: "respiratory",
    icon: "Droplets",
    severity: "critical",
    description:
      "Submersion incident — water in lungs, potential cardiac arrest.",
    overview:
      "Near drowning can cause delayed pulmonary edema even after apparent recovery. All submersion victims need hospital monitoring for at least 24 hours. Hypothermia often accompanies drowning — 'not dead until warm and dead.'",
    signs_and_symptoms: [
      "Coughing up water",
      "Difficulty breathing",
      "Confusion",
      "Blue skin",
      "Unresponsive",
      "Vomiting",
      "Chest pain",
    ],
    steps: [
      {
        order: 1,
        title: "Rescue Safely",
        description:
          "Use reaching aids (pole, rope, floatation device). Do NOT enter water unless trained.",
        warning: "Drowning persons can pull rescuers under.",
        duration_seconds: 30,
      },
      {
        order: 2,
        title: "Call Emergency",
        description:
          "Dial 112. Even if person seems recovered — all need hospital monitoring.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "Start CPR if Needed",
        description:
          "If not breathing, start with 5 rescue breaths, then standard CPR 30:2. Water in lungs needs extra breaths.",
        duration_seconds: 120,
      },
      {
        order: 4,
        title: "Recovery Position",
        description:
          "If breathing, place on side (recovery position) to drain water. Keep warm.",
        duration_seconds: 15,
      },
      {
        order: 5,
        title: "Treat Hypothermia",
        description:
          "Remove wet clothing, wrap in warm blankets, warm drinks if conscious.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT try to 'drain water' by pressing stomach",
      "Do NOT assume recovered if coughing clears",
      "Do NOT leave unmonitored for 24 hours",
    ],
    escalation_triggers: [
      {
        condition: "Breathing worsens hours after incident",
        action: "Secondary drowning — emergency hospital",
        urgency: "critical",
      },
    ],
    tags: ["drowning", "submersion", "water", "CPR", "hypothermia", "swimming"],
    version: 1,
    is_active: true,
  },
  {
    id: "smoke-inhalation",
    name: "Smoke Inhalation",
    group: "respiratory",
    icon: "Flame",
    severity: "critical",
    description:
      "Toxic fumes damage airways and lungs — silent killer in fires.",
    overview:
      "Smoke inhalation causes more fire deaths than burns. Hot gases burn airways, toxic chemicals (CO, cyanide) poison the blood. Symptoms may be delayed hours. All fire exposure victims need medical evaluation.",
    signs_and_symptoms: [
      "Coughing, hoarseness",
      "Sooty sputum or nostrils",
      "Singed facial/nasal hair",
      "Difficulty breathing",
      "Confusion or drowsiness",
      "Cherry-red skin (CO poisoning)",
      "Burns around mouth/nose",
    ],
    steps: [
      {
        order: 1,
        title: "Move to Fresh Air",
        description:
          "Remove from smoke-filled area immediately. Do NOT re-enter building.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Call Emergency",
        description:
          "Dial 112. All smoke inhalation needs hospital evaluation.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "100% Oxygen",
        description:
          "Apply high-flow oxygen if available. Open-air positioning.",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "Position for Breathing",
        description:
          "Sit upright. Monitor for airway swelling — hoarseness is a warning sign.",
        duration_seconds: 300,
      },
      {
        order: 5,
        title: "Monitor 24 Hours",
        description:
          "Delayed pulmonary edema can occur 24-72 hours after exposure.",
        duration_seconds: 60,
      },
    ],
    what_not_to_do: [
      "Do NOT re-enter building",
      "Do NOT assume ok if feeling fine initially",
      "Do NOT ignore hoarseness",
    ],
    escalation_triggers: [
      {
        condition: "Hoarseness or stridor developing",
        action: "Airway swelling — intubation may be needed",
        urgency: "critical",
      },
    ],
    tags: [
      "smoke",
      "inhalation",
      "fire",
      "carbon monoxide",
      "CO",
      "burns",
      "toxic",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "croup-child",
    name: "Croup (Barking Cough)",
    group: "respiratory",
    icon: "Baby",
    severity: "high",
    description: "Child's airway swelling causing seal-like barking cough.",
    overview:
      "Croup is viral inflammation of the upper airway in children 6mo–6yrs. The characteristic barking cough and stridor (high-pitched breathing) are caused by swelling below the vocal cords. Most cases are mild but severe cases can obstruct the airway.",
    signs_and_symptoms: [
      "Barking seal-like cough",
      "Stridor (harsh breathing)",
      "Hoarse voice",
      "Worse at night",
      "Low-grade fever",
      "Difficulty breathing in severe cases",
    ],
    steps: [
      {
        order: 1,
        title: "Stay Calm",
        description:
          "Crying worsens airway narrowing. Hold child upright. Speak soothingly.",
        duration_seconds: 30,
      },
      {
        order: 2,
        title: "Cool Night Air",
        description:
          "Take child outside to breathe cool night air for 10-15 minutes. This often reduces swelling.",
        duration_seconds: 600,
      },
      {
        order: 3,
        title: "Steam Therapy",
        description:
          "Alternatively, run hot shower and sit in steamy bathroom for 10 minutes.",
        duration_seconds: 600,
      },
      {
        order: 4,
        title: "Fluids",
        description: "Offer warm clear fluids in small sips.",
        duration_seconds: 60,
      },
      {
        order: 5,
        title: "Fever Management",
        description: "Give age-appropriate paracetamol/ibuprofen if feverish.",
        duration_seconds: 15,
      },
    ],
    what_not_to_do: [
      "Do NOT give cough medicine",
      "Do NOT make child cry unnecessarily",
      "Do NOT give honey to children under 1",
    ],
    escalation_triggers: [
      {
        condition: "Stridor at rest, drooling, or blue lips",
        action: "Emergency — severe airway obstruction",
        urgency: "critical",
      },
    ],
    tags: ["croup", "barking cough", "child", "stridor", "airway", "pediatric"],
    version: 1,
    is_active: true,
  },
  {
    id: "foreign-body-airway",
    name: "Foreign Body Aspiration",
    group: "respiratory",
    icon: "CircleX",
    severity: "critical",
    description:
      "Object inhaled into airway — partial or complete obstruction.",
    overview:
      "Foreign body aspiration is most common in toddlers and elderly. Complete obstruction is immediately life-threatening. Partial obstruction (coughing) should not be interfered with. Heimlich maneuver for complete obstruction only.",
    signs_and_symptoms: [
      "Sudden coughing during eating/playing",
      "Inability to speak or cry",
      "High-pitched wheezing",
      "Clutching throat (universal choking sign)",
      "Blue skin",
      "Loss of consciousness",
    ],
    steps: [
      {
        order: 1,
        title: "Assess Severity",
        description:
          "Can they cough, speak, or cry? If YES — encourage coughing. If NO — act immediately.",
        duration_seconds: 5,
      },
      {
        order: 2,
        title: "If Can't Breathe (Adult/Child >1yr)",
        description:
          "Stand behind, fist above navel, grasp with other hand. Give 5 sharp upward abdominal thrusts.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "If Infant (<1yr)",
        description:
          "5 back blows (face down on forearm) then 5 chest thrusts (face up). Alternate.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "If Unconscious",
        description:
          "Lay flat, call 112, begin CPR. Check mouth before each breath for visible object.",
        duration_seconds: 120,
      },
    ],
    what_not_to_do: [
      "Do NOT do blind finger sweeps",
      "Do NOT interfere if coughing effectively",
      "Do NOT do abdominal thrusts on infants",
    ],
    escalation_triggers: [
      {
        condition: "Person becomes unconscious",
        action: "Begin CPR immediately, call 112",
        urgency: "critical",
      },
    ],
    tags: [
      "choking",
      "aspiration",
      "foreign body",
      "heimlich",
      "airway obstruction",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "epiglottitis",
    name: "Epiglottitis",
    group: "respiratory",
    icon: "ThermometerSun",
    severity: "critical",
    description:
      "Rapidly swelling epiglottis blocks airway — medical emergency.",
    overview:
      "Epiglottitis is rapid swelling of the epiglottis (tissue above windpipe) that can completely block the airway within hours. Unlike croup, it's a bacterial infection requiring antibiotics and often intubation. Do NOT examine the throat.",
    signs_and_symptoms: [
      "Severe sore throat with rapid onset",
      "High fever",
      "Drooling (can't swallow)",
      "Muffled voice",
      "Sitting upright, leaning forward, chin out (sniffing position)",
      "Stridor",
      "Appears very ill",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency Immediately",
        description:
          "Dial 112. State suspected epiglottitis, airway emergency.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Keep Calm and Upright",
        description:
          "Let patient sit in whatever position is most comfortable. Usually upright leaning forward.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Do NOT Examine Throat",
        description:
          "Do NOT attempt to look in throat or use tongue depressor — can trigger complete obstruction.",
        warning: "Throat examination can cause lethal airway spasm.",
        duration_seconds: 5,
      },
      {
        order: 4,
        title: "Minimize Disturbance",
        description:
          "Do not upset patient (especially children). Anxiety worsens airway swelling.",
        duration_seconds: 300,
      },
    ],
    what_not_to_do: [
      "Do NOT look in throat",
      "Do NOT lay patient down",
      "Do NOT give oral medication",
      "Do NOT make child cry",
    ],
    escalation_triggers: [
      {
        condition: "Complete airway obstruction",
        action: "Bag-valve-mask or surgical airway needed",
        urgency: "critical",
      },
    ],
    tags: [
      "epiglottitis",
      "airway",
      "swelling",
      "throat",
      "bacterial",
      "drooling",
    ],
    version: 1,
    is_active: true,
  },

  // ── NEUROLOGICAL (2–10) ───────────────────────────
  {
    id: "seizure-general",
    name: "Seizure / Convulsion",
    group: "neurological",
    icon: "Zap",
    severity: "high",
    description: "Uncontrolled electrical brain activity causing convulsions.",
    overview:
      "Seizures result from abnormal electrical discharges in the brain. Most seizures are self-limiting (2-5 minutes). The main danger is injury during the seizure and aspiration. Status epilepticus (>5 min) is a medical emergency.",
    signs_and_symptoms: [
      "Sudden fall",
      "Rhythmic jerking of limbs",
      "Eyes rolling back",
      "Loss of consciousness",
      "Incontinence",
      "Tongue biting",
      "Confusion after (postictal state)",
    ],
    steps: [
      {
        order: 1,
        title: "Protect from Injury",
        description:
          "Clear area of hard/sharp objects. Place something soft under head.",
        duration_seconds: 10,
      },
      {
        order: 2,
        title: "Time the Seizure",
        description: "Note start time. If >5 minutes, call 112.",
        duration_seconds: 5,
      },
      {
        order: 3,
        title: "Recovery Position After",
        description:
          "Once jerking stops, roll onto side (recovery position) to prevent choking.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Stay With Them",
        description:
          "Remain with person until fully alert. They will be confused — reassure gently.",
        duration_seconds: 600,
      },
    ],
    what_not_to_do: [
      "Do NOT put anything in mouth",
      "Do NOT restrain the person",
      "Do NOT give food/water until fully alert",
      "Do NOT move them unless in danger",
    ],
    escalation_triggers: [
      {
        condition: "Seizure lasting >5 minutes",
        action: "Status epilepticus — emergency, call 112",
        urgency: "critical",
      },
      {
        condition: "Second seizure without regaining consciousness",
        action: "Critical — emergency transport",
        urgency: "critical",
      },
    ],
    tags: ["seizure", "convulsion", "epilepsy", "fits", "postictal"],
    version: 1,
    is_active: true,
  },
  {
    id: "meningitis",
    name: "Meningitis",
    group: "neurological",
    icon: "Bug",
    severity: "critical",
    description:
      "Brain and spinal membrane infection — rash, stiff neck, light sensitivity.",
    overview:
      "Bacterial meningitis can kill within hours. The classic triad is fever, neck stiffness, and altered mental status. A non-blanching rash (doesn't fade when pressed with glass) is a red flag for meningococcal septicemia.",
    signs_and_symptoms: [
      "Severe headache",
      "Stiff neck (can't touch chin to chest)",
      "High fever",
      "Sensitivity to light",
      "Non-blanching rash",
      "Nausea/vomiting",
      "Confusion or drowsiness",
      "Seizures",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description: "Dial 112. State suspected meningitis — time-critical.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Glass Test for Rash",
        description:
          "Press clear glass against rash. If rash does NOT fade — this is meningococcal septicemia.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "Keep in Dark, Quiet Room",
        description: "Reduce light and noise — both worsen symptoms.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Monitor Consciousness",
        description: "Track alertness level. Deterioration can be rapid.",
        duration_seconds: 300,
      },
      {
        order: 5,
        title: "Fever Management",
        description:
          "Give paracetamol if able to swallow. Cool cloths to forehead.",
        duration_seconds: 60,
      },
    ],
    what_not_to_do: [
      "Do NOT wait for rash to appear before suspecting",
      "Do NOT delay hospital transfer",
      "Do NOT give aspirin to children",
    ],
    escalation_triggers: [
      {
        condition: "Non-blanching rash spreading",
        action: "Meningococcal sepsis — minutes matter",
        urgency: "critical",
      },
      {
        condition: "Decreasing consciousness",
        action: "Brain swelling — immediate transport",
        urgency: "critical",
      },
    ],
    tags: [
      "meningitis",
      "rash",
      "neck stiffness",
      "infection",
      "brain",
      "sepsis",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "fainting-syncope",
    name: "Fainting (Syncope)",
    group: "neurological",
    icon: "User",
    severity: "medium",
    description: "Brief loss of consciousness due to reduced brain blood flow.",
    overview:
      "Fainting (vasovagal syncope) is a brief loss of consciousness from temporarily reduced blood flow to the brain. While usually benign, it can indicate cardiac problems, particularly in older adults or during exercise.",
    signs_and_symptoms: [
      "Sudden collapse",
      "Brief unconsciousness (seconds to a minute)",
      "Pale, sweaty skin",
      "Rapid recovery",
      "May feel dizzy/nauseous before",
      "Slow pulse before fainting",
    ],
    steps: [
      {
        order: 1,
        title: "Lay Person Flat",
        description:
          "If they faint, lay them flat and raise legs 30cm to restore blood flow to brain.",
        duration_seconds: 10,
      },
      {
        order: 2,
        title: "If About to Faint",
        description:
          "Sit them down with head between knees. Or have them lie down preemptively.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Check for Injury",
        description:
          "Examine for head injury from fall. Look for bumps, bleeding, confusion.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Gradual Recovery",
        description:
          "Keep lying down 10-15 minutes. Sit up slowly. Offer water after alert.",
        duration_seconds: 600,
      },
    ],
    what_not_to_do: [
      "Do NOT splash water on face",
      "Do NOT slap or shake",
      "Do NOT let them get up too quickly",
    ],
    escalation_triggers: [
      {
        condition: "Fainting during exercise or with chest pain",
        action: "Possible cardiac cause — emergency evaluation",
        urgency: "critical",
      },
      {
        condition: "Does not regain consciousness within 1 minute",
        action: "Not simple faint — call 112",
        urgency: "high",
      },
    ],
    tags: ["fainting", "syncope", "vasovagal", "collapse", "unconscious"],
    version: 1,
    is_active: true,
  },
  {
    id: "migraine-severe",
    name: "Severe Migraine",
    group: "neurological",
    icon: "CloudLightning",
    severity: "medium",
    description:
      "Intense headache with nausea, light sensitivity — could mask stroke.",
    overview:
      "Severe migraines cause debilitating pain with nausea, light/sound sensitivity, and sometimes visual aura or focal neurological symptoms. Important to distinguish from stroke or subarachnoid hemorrhage — 'worst headache of life' = emergency.",
    signs_and_symptoms: [
      "Severe throbbing headache (often one-sided)",
      "Nausea and vomiting",
      "Sensitivity to light and sound",
      "Visual aura (flashing lights, blind spots)",
      "Sometimes numbness or speech difficulty",
    ],
    steps: [
      {
        order: 1,
        title: "Rule Out Stroke",
        description:
          "FAST test: Face drooping? Arm weakness? Speech slurred? Time to call 112. If any positive, treat as stroke.",
        duration_seconds: 30,
      },
      {
        order: 2,
        title: "Dark Quiet Room",
        description:
          "Move to dark, quiet, cool room. Minimize all sensory input.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "Medication",
        description:
          "Give prescribed migraine medication if available. OTC: ibuprofen + paracetamol together.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Cold Compress",
        description:
          "Apply cold pack to forehead or back of neck. 20 minutes on, 20 off.",
        duration_seconds: 1200,
      },
      {
        order: 5,
        title: "Hydrate",
        description: "Small sips of water. Dehydration worsens migraines.",
        duration_seconds: 60,
      },
    ],
    what_not_to_do: [
      "Do NOT ignore 'worst headache ever' — could be brain bleed",
      "Do NOT overuse painkillers (causes rebound)",
      "Do NOT expose to bright lights",
    ],
    escalation_triggers: [
      {
        condition: "Worst headache of life with sudden onset",
        action: "Possible subarachnoid hemorrhage — emergency",
        urgency: "critical",
      },
      {
        condition: "Neurological symptoms lasting >1 hour",
        action: "Possible stroke — FAST test, call 112",
        urgency: "critical",
      },
    ],
    tags: ["migraine", "headache", "aura", "nausea", "photophobia"],
    version: 1,
    is_active: true,
  },
  {
    id: "spinal-cord-compression",
    name: "Acute Spinal Cord Compression",
    group: "neurological",
    icon: "AlertOctagon",
    severity: "critical",
    description:
      "Tumor or disc pressing on spinal cord — progressive paralysis risk.",
    overview:
      "Non-traumatic spinal cord compression can occur from disc herniation, tumor, or abscess. Progressive leg weakness, bladder dysfunction, and back pain require emergency MRI and surgery within hours to prevent permanent paralysis.",
    signs_and_symptoms: [
      "Severe back pain",
      "Progressive leg weakness",
      "Numbness in legs/perineum",
      "Loss of bladder control",
      "Difficulty walking",
      "Saddle anesthesia",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description:
          "Dial 112 or go to emergency room — need MRI within hours.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Keep Person Flat",
        description: "Do not let them walk if legs are weak — risk of fall.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Note Timing",
        description:
          "Record when symptoms started — surgical timing depends on this.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "nil by mouth",
        description: "No food or drink — surgery may be needed urgently.",
        duration_seconds: 5,
      },
    ],
    what_not_to_do: [
      "Do NOT delay — paralysis becomes permanent",
      "Do NOT manipulate the spine",
      "Do NOT ignore bladder symptoms",
    ],
    escalation_triggers: [
      {
        condition: "Complete loss of bladder control or leg movement",
        action: "Surgical emergency — hours matter",
        urgency: "critical",
      },
    ],
    tags: [
      "spinal cord",
      "compression",
      "paralysis",
      "cauda equina",
      "disc",
      "tumor",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "status-epilepticus",
    name: "Status Epilepticus",
    group: "neurological",
    icon: "ZapOff",
    severity: "critical",
    description:
      "Seizure lasting >5 minutes — brain damage risk without treatment.",
    overview:
      "Status epilepticus is a seizure lasting >5 minutes or multiple seizures without regaining consciousness between them. It is a medical emergency causing brain damage, hyperthermia, and death without treatment.",
    signs_and_symptoms: [
      "Continuous convulsions >5 minutes",
      "No consciousness between seizures",
      "High fever developing",
      "Blue skin",
      "Excessive salivation",
    ],
    steps: [
      {
        order: 1,
        title: "Call 112 Immediately",
        description:
          "State seizure lasting over 5 minutes — status epilepticus.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Protect from Injury",
        description: "Clear all objects. Pad head. Note time.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Give Emergency Medication",
        description:
          "If prescribed buccal midazolam or rectal diazepam, administer now.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Recovery Position",
        description:
          "If seizure stops, roll onto side immediately. Suction/clear airway.",
        duration_seconds: 15,
      },
    ],
    what_not_to_do: [
      "Do NOT put anything in mouth",
      "Do NOT restrain",
      "Do NOT delay calling emergency",
    ],
    escalation_triggers: [
      {
        condition: "Seizure >10 minutes despite medication",
        action: "Refractory status — ICU needed",
        urgency: "critical",
      },
    ],
    tags: [
      "status epilepticus",
      "prolonged seizure",
      "emergency",
      "brain damage",
      "midazolam",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "transient-ischemic-attack",
    name: "TIA (Mini-Stroke)",
    group: "neurological",
    icon: "Clock",
    severity: "high",
    description:
      "Temporary stroke symptoms that resolve — WARNING of full stroke coming.",
    overview:
      "A TIA causes temporary stroke-like symptoms (face droop, arm weakness, speech problems) that resolve within minutes to hours. A TIA is a major warning — 1 in 5 people have a full stroke within 48 hours. Emergency evaluation is critical.",
    signs_and_symptoms: [
      "Temporary face drooping",
      "Arm/leg weakness resolving",
      "Brief speech difficulty",
      "Transient vision loss in one eye",
      "Dizziness",
      "Symptoms lasting minutes to hours then resolving completely",
    ],
    steps: [
      {
        order: 1,
        title: "FAST Test",
        description:
          "Face drooping? Arm weakness? Speech slurred? Time to call 112.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Call Emergency Even If Resolved",
        description:
          "Even if symptoms gone — call 112 or go to ER immediately.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "Note Exact Timing",
        description:
          "Record when symptoms started and when they resolved — critical for treatment.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Give Aspirin",
        description:
          "If available and not allergic, give 300mg aspirin immediately.",
        duration_seconds: 15,
      },
    ],
    what_not_to_do: [
      "Do NOT ignore because symptoms resolved",
      "Do NOT drive yourself to hospital",
      "Do NOT wait to see if it happens again",
    ],
    escalation_triggers: [
      {
        condition: "Symptoms return or don't resolve",
        action: "This is now a stroke — emergency",
        urgency: "critical",
      },
    ],
    tags: [
      "TIA",
      "mini stroke",
      "transient",
      "FAST",
      "warning",
      "stroke prevention",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "raised-intracranial-pressure",
    name: "Raised Intracranial Pressure",
    group: "neurological",
    icon: "ArrowUp",
    severity: "critical",
    description:
      "Increased brain pressure — headache, vomiting, vision changes.",
    overview:
      "Raised intracranial pressure can result from brain tumors, bleeding, infection, or hydrocephalus. Without treatment, it causes brainstem herniation (coning) and death. The classic triad is headache, vomiting, and papilledema.",
    signs_and_symptoms: [
      "Worsening headache (especially morning)",
      "Projectile vomiting",
      "Blurred or double vision",
      "Declining consciousness",
      "Cushing's triad: high BP, slow pulse, irregular breathing",
      "Unequal pupils",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description: "Dial 112 immediately — neurosurgical emergency.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Elevate Head",
        description:
          "Position head up 30 degrees. Keep neck straight to allow venous drainage.",
        duration_seconds: 10,
      },
      {
        order: 3,
        title: "Monitor Consciousness",
        description:
          "Track GCS: eye opening, verbal response, motor response. Note any deterioration.",
        duration_seconds: 300,
      },
      {
        order: 4,
        title: "Prevent Vomiting Aspiration",
        description:
          "If vomiting, turn head to side. Have suction ready if available.",
        duration_seconds: 60,
      },
    ],
    what_not_to_do: [
      "Do NOT lay flat",
      "Do NOT give excessive fluids",
      "Do NOT ignore morning headaches with vomiting",
    ],
    escalation_triggers: [
      {
        condition: "Fixed dilated pupil developing",
        action: "Brain herniation imminent — seconds matter",
        urgency: "critical",
      },
    ],
    tags: [
      "intracranial pressure",
      "brain swelling",
      "herniation",
      "headache",
      "neurosurgery",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "guillain-barre",
    name: "Guillain-Barré Syndrome",
    group: "neurological",
    icon: "TrendingDown",
    severity: "high",
    description:
      "Ascending paralysis after infection — legs up to breathing muscles.",
    overview:
      "GBS is an autoimmune condition where the immune system attacks peripheral nerves, causing ascending weakness from legs upward. It can affect breathing muscles (respiratory failure) and requires ICU monitoring. Usually follows a viral illness.",
    signs_and_symptoms: [
      "Tingling in feet/hands spreading upward",
      "Progressive leg weakness",
      "Difficulty walking",
      "Facial weakness (both sides)",
      "Difficulty swallowing",
      "Breathing difficulty",
      "Back pain",
    ],
    steps: [
      {
        order: 1,
        title: "Seek Emergency Care",
        description:
          "Go to emergency room immediately — progressive paralysis needs hospital.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Monitor Breathing",
        description:
          "Ask person to count to 20 in one breath. If <15, breathing muscles weakening.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Document Progression",
        description:
          "Note which muscles are weak and when it started — helps doctors.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Prevent Falls",
        description:
          "Keep person seated/lying — legs may give way without warning.",
        duration_seconds: 60,
      },
    ],
    what_not_to_do: [
      "Do NOT wait for symptoms to resolve on their own",
      "Do NOT delay if breathing affected",
      "Do NOT give steroids (not effective in GBS)",
    ],
    escalation_triggers: [
      {
        condition: "Cannot count to 15 in one breath",
        action: "Respiratory failure risk — ICU needed",
        urgency: "critical",
      },
    ],
    tags: [
      "guillain-barre",
      "GBS",
      "paralysis",
      "ascending",
      "autoimmune",
      "weakness",
    ],
    version: 1,
    is_active: true,
  },

  // ── MEDICAL (2–10) ───────────────────────────────
  {
    id: "diabetic-hypoglycemia",
    name: "Hypoglycemia (Low Blood Sugar)",
    group: "medical",
    icon: "TrendingDown",
    severity: "high",
    description:
      "Dangerously low blood sugar — confusion, shakiness, potential seizure.",
    overview:
      "Hypoglycemia occurs when blood sugar drops below 70 mg/dL. In diabetics on insulin, it can cause seizures, unconsciousness, and death. Fast-acting sugar is the treatment. Every minute counts when severely low.",
    signs_and_symptoms: [
      "Shakiness and trembling",
      "Sweating",
      "Confusion and irritability",
      "Rapid heartbeat",
      "Hunger",
      "Blurred vision",
      "Slurred speech",
      "Seizures if severe",
    ],
    steps: [
      {
        order: 1,
        title: "Give Fast Sugar",
        description:
          "If conscious: give glucose tablets (15-20g), juice, regular soda, or sugar dissolved in water.",
        duration_seconds: 30,
      },
      {
        order: 2,
        title: "Wait 15 Minutes",
        description:
          "Check blood sugar after 15 minutes. If still low, give another 15g sugar.",
        duration_seconds: 900,
      },
      {
        order: 3,
        title: "Follow-up Snack",
        description:
          "Once recovering, give complex carb snack (crackers with peanut butter, sandwich).",
        duration_seconds: 60,
      },
      {
        order: 4,
        title: "If Unconscious",
        description:
          "Do NOT put anything in mouth. Place in recovery position. Call 112. Give glucagon injection if available.",
        duration_seconds: 15,
      },
    ],
    what_not_to_do: [
      "Do NOT put food/drink in mouth of unconscious person",
      "Do NOT give insulin (makes it worse)",
      "Do NOT leave alone until fully recovered",
    ],
    escalation_triggers: [
      {
        condition: "Unconscious or seizing",
        action: "Glucagon injection if available, call 112",
        urgency: "critical",
      },
    ],
    tags: [
      "hypoglycemia",
      "low blood sugar",
      "diabetes",
      "insulin",
      "glucose",
      "sugar",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "diabetic-ketoacidosis",
    name: "Diabetic Ketoacidosis (DKA)",
    group: "medical",
    icon: "Droplets",
    severity: "critical",
    description:
      "Life-threatening diabetes complication — acidic blood, dehydration.",
    overview:
      "DKA occurs when the body cannot use glucose (due to insufficient insulin) and breaks down fat, producing toxic ketone acids. Common in Type 1 diabetes. It can cause cerebral edema, cardiac arrest, and death.",
    signs_and_symptoms: [
      "Excessive thirst and urination",
      "Nausea and vomiting",
      "Abdominal pain",
      "Fruity breath (acetone)",
      "Rapid deep breathing (Kussmaul)",
      "Confusion or drowsiness",
      "High blood sugar >300 mg/dL",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description:
          "Dial 112. DKA requires IV insulin and fluids — hospital only.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Give Fluids",
        description:
          "If conscious, give water to drink — dehydration is severe.",
        duration_seconds: 60,
      },
      {
        order: 3,
        title: "Check Blood Sugar",
        description: "If meter available, check BG. DKA typically >300 mg/dL.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Do NOT Give More Insulin",
        description:
          "Hospital will manage insulin IV — giving too much causes dangerous potassium shifts.",
        warning: "Incorrect insulin dosing in DKA can cause cardiac arrest.",
        duration_seconds: 5,
      },
    ],
    what_not_to_do: [
      "Do NOT give insulin without medical supervision",
      "Do NOT ignore fruity breath and rapid breathing",
      "Do NOT delay hospital",
    ],
    escalation_triggers: [
      {
        condition: "Decreasing consciousness",
        action: "Brain edema risk — critical transport",
        urgency: "critical",
      },
    ],
    tags: ["DKA", "ketoacidosis", "diabetes", "ketones", "insulin", "acidosis"],
    version: 1,
    is_active: true,
  },
  {
    id: "severe-dehydration",
    name: "Severe Dehydration",
    group: "medical",
    icon: "Droplet",
    severity: "high",
    description:
      "Critical fluid loss — sunken eyes, no tears, rapid heart rate.",
    overview:
      "Severe dehydration results from vomiting, diarrhea, heat, or inadequate fluid intake. It causes organ failure, seizures, and death if untreated. Children and elderly are most at risk.",
    signs_and_symptoms: [
      "Extreme thirst",
      "Little or no urine (dark color)",
      "Sunken eyes",
      "No tears when crying (children)",
      "Dry mouth and tongue",
      "Rapid heartbeat",
      "Low blood pressure",
      "Confusion or lethargy",
    ],
    steps: [
      {
        order: 1,
        title: "Start Oral Rehydration",
        description:
          "Give ORS solution or mix: 1L water + 6 tsp sugar + ½ tsp salt. Small frequent sips.",
        duration_seconds: 60,
      },
      {
        order: 2,
        title: "Small Frequent Amounts",
        description:
          "Give 5ml (1 tsp) every minute for children. Don't let them gulp.",
        duration_seconds: 600,
      },
      {
        order: 3,
        title: "Seek Medical Care",
        description:
          "If unable to keep fluids down or signs of severe dehydration — hospital for IV fluids.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Cool Environment",
        description:
          "Move to shade/AC. Remove excess clothing. Cool wet cloths.",
        duration_seconds: 60,
      },
    ],
    what_not_to_do: [
      "Do NOT give large amounts at once (causes vomiting)",
      "Do NOT give sugary drinks only (no electrolytes)",
      "Do NOT ignore dark urine",
    ],
    escalation_triggers: [
      {
        condition: "Unable to keep any fluids down",
        action: "Needs IV fluids — emergency",
        urgency: "high",
      },
      {
        condition: "Confusion or lethargy developing",
        action: "Organ failure risk — critical transport",
        urgency: "critical",
      },
    ],
    tags: [
      "dehydration",
      "fluid loss",
      "ORS",
      "diarrhea",
      "vomiting",
      "electrolytes",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "allergic-reaction-moderate",
    name: "Allergic Reaction (Moderate)",
    group: "medical",
    icon: "Shield",
    severity: "medium",
    description: "Hives, swelling, itching — could progress to anaphylaxis.",
    overview:
      "Moderate allergic reactions cause localized or widespread hives, swelling, and itching but WITHOUT breathing difficulty or cardiovascular collapse. They can escalate to anaphylaxis — monitor closely for 4 hours.",
    signs_and_symptoms: [
      "Hives (red raised itchy welts)",
      "Swelling of face or lips",
      "Itching all over",
      "Runny nose and sneezing",
      "Mild nausea",
      "No difficulty breathing (important distinction)",
    ],
    steps: [
      {
        order: 1,
        title: "Give Antihistamine",
        description:
          "Give cetirizine (10mg) or diphenhydramine (25-50mg adult). Follow package directions.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Remove Allergen",
        description:
          "Identify and remove trigger — stop eating food, remove insect stinger, move away from substance.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Cool Compresses",
        description: "Apply cool damp cloth to hives to reduce itching.",
        duration_seconds: 300,
      },
      {
        order: 4,
        title: "Monitor for 4 Hours",
        description:
          "Watch for escalation: throat swelling, breathing difficulty, dizziness = anaphylaxis.",
        duration_seconds: 600,
      },
    ],
    what_not_to_do: [
      "Do NOT ignore worsening symptoms",
      "Do NOT assume it won't progress",
      "Do NOT give aspirin for allergic reactions",
    ],
    escalation_triggers: [
      {
        condition: "Any throat swelling or breathing difficulty",
        action: "This is now anaphylaxis — give EpiPen, call 112",
        urgency: "critical",
      },
    ],
    tags: [
      "allergy",
      "hives",
      "urticaria",
      "swelling",
      "antihistamine",
      "itching",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "chest-pain-assessment",
    name: "Chest Pain Assessment",
    group: "medical",
    icon: "Stethoscope",
    severity: "high",
    description:
      "Systematic assessment of chest pain to determine cause and urgency.",
    overview:
      "Chest pain has many causes from life-threatening (heart attack, PE, aortic dissection) to benign (muscle strain, reflux). Proper assessment determines urgency. When in doubt, always treat as cardiac until proven otherwise.",
    signs_and_symptoms: [
      "Any chest pain or pressure",
      "Varies from sharp to dull to burning",
      "May radiate to arm, jaw, back, or stomach",
      "May have associated breathlessness, sweating, nausea",
    ],
    steps: [
      {
        order: 1,
        title: "OPQRST Assessment",
        description:
          "Onset (when?), Provocation (what makes worse?), Quality (sharp/dull?), Radiation (where spreads?), Severity (1-10), Time (how long?).",
        duration_seconds: 60,
      },
      {
        order: 2,
        title: "Check for Red Flags",
        description:
          "Crushing pain, radiating to arm/jaw, sweating, breathless = treat as heart attack.",
        duration_seconds: 15,
      },
      {
        order: 3,
        title: "If Cardiac Suspected",
        description:
          "Call 112, give aspirin 300mg, sit upright, prepare for CPR.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "If Musculoskeletal",
        description:
          "Pain reproducible by pressing, worsens with movement — likely muscular. NSAIDs and rest.",
        duration_seconds: 15,
      },
    ],
    what_not_to_do: [
      "Do NOT assume chest pain is 'just indigestion'",
      "Do NOT delay calling emergency for cardiac-type pain",
    ],
    escalation_triggers: [
      {
        condition: "Tearing pain in chest/back",
        action: "Possible aortic dissection — immediate emergency",
        urgency: "critical",
      },
    ],
    tags: ["chest pain", "assessment", "OPQRST", "cardiac", "diagnosis"],
    version: 1,
    is_active: true,
  },
  {
    id: "kidney-stone-attack",
    name: "Kidney Stone Attack",
    group: "medical",
    icon: "Flame",
    severity: "high",
    description: "Extreme flank pain from stone passing through ureter.",
    overview:
      "Kidney stones cause some of the worst pain possible. The pain comes in waves (colic) as the stone moves through the ureter. Most pass on their own but large stones and those causing infection or kidney blockage need emergency treatment.",
    signs_and_symptoms: [
      "Severe flank/back pain (waves)",
      "Pain radiating to groin",
      "Blood in urine (pink/red)",
      "Nausea and vomiting",
      "Frequent urination",
      "Inability to sit still, writhing",
    ],
    steps: [
      {
        order: 1,
        title: "Pain Relief",
        description:
          "Give NSAIDs (ibuprofen 400-600mg) — more effective than paracetamol for renal colic.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Hydrate",
        description:
          "Drink plenty of water (2-3L/day) to help flush the stone.",
        duration_seconds: 60,
      },
      {
        order: 3,
        title: "Heat Application",
        description:
          "Apply hot water bottle or heating pad to affected flank for comfort.",
        duration_seconds: 300,
      },
      {
        order: 4,
        title: "Seek Medical Care",
        description:
          "Go to hospital if: fever, unable to urinate, pain uncontrolled, only one kidney.",
        duration_seconds: 15,
      },
    ],
    what_not_to_do: [
      "Do NOT ignore fever with kidney stone (infection)",
      "Do NOT restrict fluids",
      "Do NOT delay if unable to urinate",
    ],
    escalation_triggers: [
      {
        condition: "Fever >38°C with stone symptoms",
        action: "Infected stone — surgical emergency",
        urgency: "critical",
      },
      {
        condition: "Complete inability to urinate",
        action: "Urinary obstruction — emergency",
        urgency: "critical",
      },
    ],
    tags: ["kidney stone", "renal colic", "flank pain", "ureter", "urology"],
    version: 1,
    is_active: true,
  },
  {
    id: "severe-nosebleed",
    name: "Severe Nosebleed",
    group: "medical",
    icon: "Droplets",
    severity: "medium",
    description: "Heavy or prolonged nosebleed — correct technique stops most.",
    overview:
      "Most nosebleeds are anterior (from front of nose) and stop with proper technique. Posterior nosebleeds (back of nose) in elderly or those on blood thinners can be life-threatening and may require hospital packing.",
    signs_and_symptoms: [
      "Bleeding from one or both nostrils",
      "Blood in throat/mouth",
      "Frequent swallowing (posterior bleed)",
      "Dizziness if significant blood loss",
    ],
    steps: [
      {
        order: 1,
        title: "Lean Forward",
        description:
          "Sit upright, lean slightly forward. NOT back — prevents blood swallowing.",
        duration_seconds: 10,
      },
      {
        order: 2,
        title: "Pinch Soft Part of Nose",
        description:
          "Pinch the SOFT part of nose (below the bone) firmly. Continue for 15 minutes continuously.",
        warning:
          "Do NOT release to check if bleeding stopped — full 15 minutes.",
        duration_seconds: 900,
      },
      {
        order: 3,
        title: "Cold Compress",
        description: "Apply ice pack to bridge of nose and forehead.",
        duration_seconds: 300,
      },
      {
        order: 4,
        title: "If Still Bleeding",
        description:
          "Repeat 15-minute pinch. If bleeding after 30 minutes total, go to emergency.",
        duration_seconds: 900,
      },
    ],
    what_not_to_do: [
      "Do NOT tilt head back",
      "Do NOT pack nose with tissue unless trained",
      "Do NOT blow nose for 24 hours after stopping",
    ],
    escalation_triggers: [
      {
        condition: "Bleeding >30 minutes despite pressure",
        action: "Hospital packing needed",
        urgency: "high",
      },
      {
        condition: "On blood thinners and heavy bleeding",
        action: "Emergency — may need reversal agent",
        urgency: "high",
      },
    ],
    tags: ["nosebleed", "epistaxis", "bleeding", "nasal", "blood thinners"],
    version: 1,
    is_active: true,
  },
  {
    id: "appendicitis",
    name: "Appendicitis",
    group: "medical",
    icon: "CircleAlert",
    severity: "high",
    description:
      "Inflamed appendix — right lower abdominal pain requiring surgery.",
    overview:
      "Appendicitis is inflammation of the appendix that can perforate (burst) within 24-72 hours, causing peritonitis. Classic presentation: pain starting around navel then moving to right lower abdomen. Requires surgery.",
    signs_and_symptoms: [
      "Pain around navel moving to right lower abdomen",
      "Pain worsens with walking, coughing",
      "Loss of appetite",
      "Nausea and vomiting",
      "Low-grade fever",
      "Rebound tenderness (pain on releasing pressure)",
    ],
    steps: [
      {
        order: 1,
        title: "Seek Medical Care",
        description:
          "Go to emergency room — appendicitis needs surgical evaluation.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Nothing by Mouth",
        description:
          "No food, water, or medication by mouth — surgery may be needed.",
        duration_seconds: 5,
      },
      {
        order: 3,
        title: "Position of Comfort",
        description:
          "Lie on back or right side with knees drawn up for comfort.",
        duration_seconds: 15,
      },
      {
        order: 4,
        title: "Do NOT Give Painkillers",
        description:
          "Pain medication can mask symptoms doctors need to assess.",
        warning:
          "Giving painkillers before surgical assessment can delay diagnosis.",
        duration_seconds: 5,
      },
    ],
    what_not_to_do: [
      "Do NOT apply heat to abdomen",
      "Do NOT give laxatives or enemas",
      "Do NOT eat or drink",
      "Do NOT press repeatedly on the area",
    ],
    escalation_triggers: [
      {
        condition: "Sudden severe pain then relief (possible perforation)",
        action: "Ruptured appendix — critical surgical emergency",
        urgency: "critical",
      },
    ],
    tags: [
      "appendicitis",
      "appendix",
      "abdominal pain",
      "surgery",
      "right lower",
    ],
    version: 1,
    is_active: true,
  },
  {
    id: "sepsis",
    name: "Sepsis",
    group: "medical",
    icon: "Thermometer",
    severity: "critical",
    description:
      "Body's extreme response to infection — organ failure and death risk.",
    overview:
      "Sepsis occurs when the body's response to infection damages its own tissues and organs. Septic shock (with dangerously low BP) kills 40% of patients. Every hour of delayed treatment increases mortality by 8%.",
    signs_and_symptoms: [
      "Fever >38°C or <36°C",
      "Heart rate >90/min",
      "Breathing rate >20/min",
      "Confusion or disorientation",
      "Mottled or discolored skin",
      "Extreme pain",
      "Low urine output",
      "'I feel like I'm going to die'",
    ],
    steps: [
      {
        order: 1,
        title: "Call Emergency",
        description: "Dial 112. State suspected sepsis — time-critical.",
        duration_seconds: 15,
      },
      {
        order: 2,
        title: "Note Vital Signs",
        description:
          "Check temperature, pulse rate, breathing rate. Inform EMS.",
        duration_seconds: 30,
      },
      {
        order: 3,
        title: "Keep Warm",
        description: "Cover with blankets but do not overheat.",
        duration_seconds: 30,
      },
      {
        order: 4,
        title: "Elevate Legs",
        description:
          "If BP is low (dizzy, faint), lay flat and raise legs 30cm.",
        duration_seconds: 10,
      },
    ],
    what_not_to_do: [
      "Do NOT delay — sepsis kills by the hour",
      "Do NOT ignore infection symptoms that worsen rapidly",
      "Do NOT give NSAIDs (may worsen kidney damage)",
    ],
    escalation_triggers: [
      {
        condition: "Mottled skin and confusion",
        action: "Septic shock — critical, IV antibiotics within 1 hour",
        urgency: "critical",
      },
    ],
    tags: [
      "sepsis",
      "infection",
      "septic shock",
      "organ failure",
      "fever",
      "emergency",
    ],
    version: 1,
    is_active: true,
  },
];
