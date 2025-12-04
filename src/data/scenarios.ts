import { DemoScenario } from "../types";

// ============================================================================
// SCENARIO 1: CHF (Heart Failure)
// ============================================================================
const scenarioCHF: DemoScenario = {
  id: "chf",
  name: "Heart Failure (CHF)",
  description: "Weight gain, swelling, and breathlessness leading to escalation",
  initialChart: {
    name: "John Smith",
    age: 68,
    conditions: ["Heart Failure", "Hypertension"],
    currentRisk: "green",
    vitals: { systolicBP: 130, diastolicBP: 80, weightKg: 80, heartRate: 72 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Lisinopril", dosage: "20mg", frequency: "Once daily", adherence: "good" },
      { name: "Carvedilol", dosage: "12.5mg", frequency: "Twice daily", adherence: "good" },
      { name: "Furosemide", dosage: "40mg", frequency: "Once daily", adherence: "partial" },
      { name: "Spironolactone", dosage: "25mg", frequency: "Once daily", adherence: "good" }
    ],
    allergies: ["Penicillin", "Sulfa drugs"],
    labResults: [
      { name: "BNP", value: 450, unit: "pg/mL", normalRange: { min: 0, max: 100 }, date: "2 days ago", trend: "up" },
      { name: "Creatinine", value: 1.4, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "2 days ago", trend: "stable" },
      { name: "Potassium", value: 4.2, unit: "mEq/L", normalRange: { min: 3.5, max: 5.0 }, date: "2 days ago", trend: "stable" },
      { name: "Sodium", value: 138, unit: "mEq/L", normalRange: { min: 136, max: 145 }, date: "2 days ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "5 days ago", systolicBP: 128, diastolicBP: 78, heartRate: 70, weightKg: 79.5 },
      { timestamp: "4 days ago", systolicBP: 130, diastolicBP: 80, heartRate: 72, weightKg: 79.8 },
      { timestamp: "3 days ago", systolicBP: 132, diastolicBP: 82, heartRate: 74, weightKg: 80 },
      { timestamp: "2 days ago", systolicBP: 130, diastolicBP: 80, heartRate: 72, weightKg: 80 }
    ],
    careGoals: [
      { metric: "Weight", target: "< 81 kg", current: "80 kg", status: "on-track" },
      { metric: "Blood Pressure", target: "< 130/80", current: "130/80", status: "on-track" },
      { metric: "Daily Fluid Intake", target: "< 2L/day", current: "1.8L", status: "on-track" }
    ],
    conditionDetails: [
      { name: "Heart Failure", stage: "Stage C", severity: "Moderate", keyMetric: "EF 35%", lastAssessment: "3 months ago" },
      { name: "Hypertension", severity: "Controlled", keyMetric: "130/80 mmHg", lastAssessment: "1 week ago" }
    ],
    provider: { name: "Dr. Sarah Chen", phone: "(555) 123-4567" },
    emergencyContact: { name: "Mary Smith", relation: "Wife", phone: "(555) 987-6543" }
  },
  steps: [
    {
      id: "chf-1",
      label: "Initial Check-in",
      messages: [
        { id: "chf-m1", sender: "ai", text: "Good morning, John! I'm your Chrona care assistant. I'll be checking in on your heart health regularly. How are you feeling today?", delayMs: 1800 },
        { id: "chf-m2", sender: "patient", text: "Morning! I'm doing alright, thanks for checking.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Initial check-in, patient stable" }
    },
    {
      id: "chf-2",
      label: "Daily Weigh-in",
      messages: [
        { id: "chf-m3", sender: "ai", text: "Great to hear! Have you had a chance to weigh yourself this morning?", delayMs: 1800 },
        { id: "chf-m4", sender: "patient", text: "Yes, I'm at 80 kg, same as yesterday.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Weight stable at baseline" }
    },
    {
      id: "chf-3",
      label: "Activity Check",
      messages: [
        { id: "chf-m5", sender: "ai", text: "Perfect. Any shortness of breath when walking or doing your usual activities today?", delayMs: 1800 },
        { id: "chf-m6", sender: "patient", text: "A tiny bit when I went up the stairs, but nothing too bad.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["mild shortness of breath on exertion"],
        riskLevel: "yellow",
        conditionStatus: "Monitoring - mild symptoms reported"
      }
    },
    {
      id: "chf-4",
      label: "Swelling Assessment",
      messages: [
        { id: "chf-m7", sender: "ai", text: "Thanks for letting me know. Have you noticed any swelling in your ankles or feet?", delayMs: 1800 },
        { id: "chf-m8", sender: "patient", text: "Now that you mention it, my ankles do look a bit puffy today.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["ankle swelling"],
        notes: "Peripheral edema noted"
      }
    },
    {
      id: "chf-5",
      label: "Weight Change Detection",
      messages: [
        { id: "chf-m9", sender: "ai", text: "I appreciate you sharing that. Can you step on the scale again and double-check your weight?", delayMs: 1800 },
        { id: "chf-m10", sender: "patient", text: "Oh, actually it says 82.5 kg now. I must have misread it earlier.", delayMs: 1500 }
      ],
      chartDelta: {
        vitals: { weightKg: 82.5 },
        notes: "Weight increased 2.5 kg from baseline"
      }
    },
    {
      id: "chf-6",
      label: "Additional Symptom Check",
      messages: [
        { id: "chf-m11", sender: "ai", text: "That's a 2.5 kg increase from your baseline. Are you having any trouble sleeping flat, or do you need extra pillows at night?", delayMs: 2100 },
        { id: "chf-m12", sender: "patient", text: "Yes, actually. I've been using an extra pillow the past two nights.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["orthopnea"],
        riskLevel: "red",
        conditionStatus: "Escalation required - fluid retention"
      }
    },
    {
      id: "chf-7",
      label: "Escalation",
      messages: [
        { id: "chf-m13", sender: "ai", text: "John, based on what you've shared - the weight gain, swelling, shortness of breath, and needing extra pillows - I'm going to alert your care team right away. These could be signs of fluid buildup that needs attention.", delayMs: 2400 },
        { id: "chf-m14", sender: "patient", text: "Oh, that sounds serious. Should I be worried?", delayMs: 1500 }
      ],
      chartDelta: { notes: "Care team alerted for urgent review" }
    },
    {
      id: "chf-8",
      label: "Reassurance & Instructions",
      messages: [
        { id: "chf-m15", sender: "ai", text: "It's good that we caught this early. A nurse will call you within the next hour. In the meantime, avoid salty foods, keep your feet elevated, and if you experience chest pain or severe difficulty breathing, please call 911 immediately.", delayMs: 2700 },
        { id: "chf-m16", sender: "patient", text: "Okay, I'll wait for the call. Thank you for checking on me.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Patient instructed, awaiting nurse callback" }
    }
  ]
};

// ============================================================================
// SCENARIO 2: Diabetes - Hypoglycemia
// ============================================================================
const scenarioDiabetesHypo: DemoScenario = {
  id: "diabetes_hypo",
  name: "Type 2 Diabetes - Hypoglycemia",
  description: "Detecting and managing a low blood sugar episode",
  initialChart: {
    name: "Maria Garcia",
    age: 54,
    conditions: ["Type 2 Diabetes", "Obesity"],
    currentRisk: "green",
    vitals: { systolicBP: 128, diastolicBP: 82, weightKg: 88, heartRate: 76 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Metformin", dosage: "1000mg", frequency: "Twice daily", adherence: "good" },
      { name: "Glipizide", dosage: "5mg", frequency: "Before meals", adherence: "good" },
      { name: "Lisinopril", dosage: "10mg", frequency: "Once daily", adherence: "good" }
    ],
    allergies: [],
    labResults: [
      { name: "HbA1c", value: 7.2, unit: "%", normalRange: { min: 4, max: 5.6 }, date: "1 month ago", trend: "down" },
      { name: "Glucose", value: 95, unit: "mg/dL", normalRange: { min: 70, max: 100 }, date: "Today", trend: "stable" },
      { name: "Creatinine", value: 0.9, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "1 month ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "3 days ago", systolicBP: 126, diastolicBP: 80, heartRate: 74, weightKg: 88.2 },
      { timestamp: "2 days ago", systolicBP: 128, diastolicBP: 82, heartRate: 76, weightKg: 88 },
      { timestamp: "Yesterday", systolicBP: 130, diastolicBP: 84, heartRate: 78, weightKg: 88 }
    ],
    careGoals: [
      { metric: "HbA1c", target: "< 7.0%", current: "7.2%", status: "needs-attention" },
      { metric: "Fasting Glucose", target: "80-130 mg/dL", current: "95 mg/dL", status: "on-track" },
      { metric: "Weight", target: "< 85 kg", current: "88 kg", status: "needs-attention" }
    ],
    conditionDetails: [
      { name: "Type 2 Diabetes", severity: "Moderate", keyMetric: "A1C 7.2%", lastAssessment: "1 month ago" },
      { name: "Obesity", severity: "Class I", keyMetric: "BMI 32", lastAssessment: "1 month ago" }
    ],
    provider: { name: "Dr. Michael Rodriguez", phone: "(555) 234-5678" },
    emergencyContact: { name: "Carlos Garcia", relation: "Husband", phone: "(555) 876-5432" }
  },
  steps: [
    {
      id: "hypo-1",
      label: "Morning Check-in",
      messages: [
        { id: "hypo-m1", sender: "ai", text: "Good morning, Maria! How are you feeling today? Did you check your blood sugar this morning?", delayMs: 1800 },
        { id: "hypo-m2", sender: "patient", text: "Hi! Yes, it was 95 mg/dL before breakfast. Feeling good!", delayMs: 1500 }
      ],
      chartDelta: { notes: "Fasting glucose 95 mg/dL - within target" }
    },
    {
      id: "hypo-2",
      label: "Medication Reminder",
      messages: [
        { id: "hypo-m3", sender: "ai", text: "Excellent! That's right in your target range. Did you take your metformin with breakfast?", delayMs: 1800 },
        { id: "hypo-m4", sender: "patient", text: "Yes, I took it about an hour ago with some toast.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Medication taken as prescribed" }
    },
    {
      id: "hypo-3",
      label: "Midday Check",
      messages: [
        { id: "hypo-m5", sender: "ai", text: "It's now early afternoon. Have you had lunch yet? How are you feeling?", delayMs: 1800 },
        { id: "hypo-m6", sender: "patient", text: "I got busy with work and skipped lunch. Feeling a bit shaky actually.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["shakiness"],
        riskLevel: "yellow",
        conditionStatus: "Possible hypoglycemia - monitoring"
      }
    },
    {
      id: "hypo-4",
      label: "Symptom Assessment",
      messages: [
        { id: "hypo-m7", sender: "ai", text: "Shakiness after skipping a meal can be a sign of low blood sugar. Are you also feeling sweaty, dizzy, or confused at all?", delayMs: 2100 },
        { id: "hypo-m8", sender: "patient", text: "Yes, I'm sweating and my heart is racing. I feel a bit lightheaded.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["sweating", "tachycardia", "lightheadedness"],
        vitals: { heartRate: 98 },
        riskLevel: "red",
        conditionStatus: "Hypoglycemia suspected - immediate action needed"
      }
    },
    {
      id: "hypo-5",
      label: "Immediate Guidance",
      messages: [
        { id: "hypo-m9", sender: "ai", text: "Maria, these are signs of low blood sugar. Please eat or drink something with fast-acting sugar RIGHT NOW - like 4 oz of juice, regular soda, or glucose tablets. Do you have anything nearby?", delayMs: 2400 },
        { id: "hypo-m10", sender: "patient", text: "I have some orange juice in the fridge. Getting it now.", delayMs: 1200 }
      ],
      chartDelta: { notes: "Patient instructed to consume fast-acting carbs" }
    },
    {
      id: "hypo-6",
      label: "Follow-up Check",
      messages: [
        { id: "hypo-m11", sender: "ai", text: "Great. Drink the juice and sit down. I'll check back with you in 15 minutes. Can you check your blood sugar if you have your meter handy?", delayMs: 2100 },
        { id: "hypo-m12", sender: "patient", text: "Just checked - it's 62 mg/dL. Drinking the juice now.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Blood glucose confirmed at 62 mg/dL - hypoglycemia" }
    },
    {
      id: "hypo-7",
      label: "Recovery Monitoring",
      messages: [
        { id: "hypo-m13", sender: "ai", text: "It's been 15 minutes. How are you feeling now? Can you check your sugar again?", delayMs: 1800 },
        { id: "hypo-m14", sender: "patient", text: "Much better! Sugar is now 89. The shaking stopped.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: [],
        vitals: { heartRate: 78 },
        riskLevel: "yellow",
        conditionStatus: "Recovering from hypoglycemic episode"
      }
    },
    {
      id: "hypo-8",
      label: "Education & Prevention",
      messages: [
        { id: "hypo-m15", sender: "ai", text: "Wonderful, you're recovering well! Please eat a proper meal now with protein and complex carbs. Remember, it's important not to skip meals when taking diabetes medication. I'm logging this episode and your care team will review it.", delayMs: 2700 },
        { id: "hypo-m16", sender: "patient", text: "I will, thank you. I won't skip lunch again!", delayMs: 1500 }
      ],
      chartDelta: {
        riskLevel: "green",
        conditionStatus: "Resolved - patient educated on prevention",
        notes: "Hypoglycemia resolved. Patient counseled on meal timing."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 3: Diabetes - Hyperglycemia
// ============================================================================
const scenarioDiabetesHyper: DemoScenario = {
  id: "diabetes_hyper",
  name: "Type 2 Diabetes - Hyperglycemia",
  description: "Managing high blood sugar with diet non-compliance",
  initialChart: {
    name: "Robert Chen",
    age: 62,
    conditions: ["Type 2 Diabetes", "Hyperlipidemia"],
    currentRisk: "green",
    vitals: { systolicBP: 135, diastolicBP: 85, weightKg: 92, heartRate: 74 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Metformin", dosage: "500mg", frequency: "Twice daily", adherence: "partial" },
      { name: "Januvia", dosage: "100mg", frequency: "Once daily", adherence: "good" },
      { name: "Atorvastatin", dosage: "40mg", frequency: "Once daily", adherence: "good" }
    ],
    allergies: ["Aspirin"],
    labResults: [
      { name: "HbA1c", value: 8.4, unit: "%", normalRange: { min: 4, max: 5.6 }, date: "2 weeks ago", trend: "up" },
      { name: "Glucose", value: 165, unit: "mg/dL", normalRange: { min: 70, max: 100 }, date: "Today", trend: "up" },
      { name: "LDL", value: 110, unit: "mg/dL", normalRange: { min: 0, max: 100 }, date: "2 weeks ago", trend: "stable" },
      { name: "Triglycerides", value: 180, unit: "mg/dL", normalRange: { min: 0, max: 150 }, date: "2 weeks ago", trend: "up" }
    ],
    careGoals: [
      { metric: "HbA1c", target: "< 7.0%", current: "8.4%", status: "critical" },
      { metric: "Fasting Glucose", target: "80-130 mg/dL", current: "165 mg/dL", status: "critical" },
      { metric: "LDL Cholesterol", target: "< 100 mg/dL", current: "110 mg/dL", status: "needs-attention" }
    ],
    conditionDetails: [
      { name: "Type 2 Diabetes", severity: "Poorly Controlled", keyMetric: "A1C 8.4%", lastAssessment: "2 weeks ago" },
      { name: "Hyperlipidemia", severity: "Moderate", keyMetric: "LDL 110", lastAssessment: "2 weeks ago" }
    ],
    provider: { name: "Dr. Lisa Wong", phone: "(555) 345-6789" }
  },
  steps: [
    {
      id: "hyper-1",
      label: "Morning Check-in",
      messages: [
        { id: "hyper-m1", sender: "ai", text: "Good morning, Robert! How was your weekend? What was your fasting blood sugar this morning?", delayMs: 1800 },
        { id: "hyper-m2", sender: "patient", text: "Morning! Had a nice weekend. My sugar was 165 this morning.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Fasting glucose 165 mg/dL - above target",
        riskLevel: "yellow",
        conditionStatus: "Elevated fasting glucose"
      }
    },
    {
      id: "hyper-2",
      label: "Diet Assessment",
      messages: [
        { id: "hyper-m3", sender: "ai", text: "165 is higher than your target of under 130. Can you tell me what you ate over the weekend?", delayMs: 1800 },
        { id: "hyper-m4", sender: "patient", text: "Well, we had a family birthday party. I had some cake and my daughter's famous pasta.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Patient reports dietary indiscretion - birthday celebration" }
    },
    {
      id: "hyper-3",
      label: "Understanding Context",
      messages: [
        { id: "hyper-m5", sender: "ai", text: "Family celebrations are special! Was this a one-day thing, or did you have higher-carb foods for a few days?", delayMs: 1800 },
        { id: "hyper-m6", sender: "patient", text: "Honestly, the leftovers lasted through the weekend. The pasta was just too good to waste.", delayMs: 1500 }
      ],
      chartDelta: { symptoms: ["dietary non-compliance"] }
    },
    {
      id: "hyper-4",
      label: "Symptom Check",
      messages: [
        { id: "hyper-m7", sender: "ai", text: "I understand - leftovers can be tempting! Are you experiencing any symptoms like increased thirst, frequent urination, or feeling more tired than usual?", delayMs: 2100 },
        { id: "hyper-m8", sender: "patient", text: "Now that you mention it, I have been drinking a lot more water and going to the bathroom more.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["polydipsia", "polyuria"],
        conditionStatus: "Hyperglycemia with classic symptoms"
      }
    },
    {
      id: "hyper-5",
      label: "Medication Check",
      messages: [
        { id: "hyper-m9", sender: "ai", text: "Those are signs your body is trying to flush out excess sugar. Have you been taking your medications as prescribed?", delayMs: 1800 },
        { id: "hyper-m10", sender: "patient", text: "I might have forgotten Saturday night... there was wine involved.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["medication non-adherence"],
        notes: "Missed medication dose Saturday",
        riskLevel: "yellow"
      }
    },
    {
      id: "hyper-6",
      label: "Action Plan",
      messages: [
        { id: "hyper-m11", sender: "ai", text: "Thank you for being honest with me, Robert. Let's get you back on track. Please take your medication now if you haven't already. Can you check your sugar again after lunch?", delayMs: 2100 },
        { id: "hyper-m12", sender: "patient", text: "Taking it now. I'll check after lunch and let you know.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Patient resuming medication schedule" }
    },
    {
      id: "hyper-7",
      label: "Post-Lunch Check",
      messages: [
        { id: "hyper-m13", sender: "ai", text: "Hi Robert, what was your post-lunch reading?", delayMs: 1800 },
        { id: "hyper-m14", sender: "patient", text: "It's 142 now. I had grilled chicken and vegetables.", delayMs: 1500 }
      ],
      chartDelta: {
        riskLevel: "green",
        conditionStatus: "Improving - patient making better choices",
        notes: "Post-prandial glucose improving at 142"
      }
    },
    {
      id: "hyper-8",
      label: "Education & Encouragement",
      messages: [
        { id: "hyper-m15", sender: "ai", text: "That's a much better reading, and great food choice! It's okay to enjoy special occasions, but try the 'small plate' strategy - taste everything in small portions. I'll share some tips for managing carbs at parties.", delayMs: 2700 },
        { id: "hyper-m16", sender: "patient", text: "That's a good idea. My wife's birthday is next month, so I'll need that!", delayMs: 1500 }
      ],
      chartDelta: { notes: "Patient receptive to education. Plan to send dietary resources." }
    }
  ]
};

// ============================================================================
// SCENARIO 4: COPD
// ============================================================================
const scenarioCOPD: DemoScenario = {
  id: "copd",
  name: "COPD",
  description: "Monitoring a COPD exacerbation with increased symptoms",
  initialChart: {
    name: "William Davis",
    age: 71,
    conditions: ["COPD", "Former Smoker"],
    currentRisk: "green",
    vitals: { systolicBP: 138, diastolicBP: 78, weightKg: 75, heartRate: 82 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Tiotropium (Spiriva)", dosage: "18mcg", frequency: "Once daily", adherence: "good" },
      { name: "Fluticasone/Salmeterol", dosage: "250/50mcg", frequency: "Twice daily", adherence: "good" },
      { name: "Albuterol (rescue)", dosage: "90mcg", frequency: "As needed", adherence: "good" },
      { name: "Azithromycin", dosage: "250mg", frequency: "3x weekly (prophylaxis)", adherence: "partial" }
    ],
    allergies: ["Aspirin (bronchospasm)"],
    labResults: [
      { name: "FEV1", value: 52, unit: "% predicted", normalRange: { min: 80, max: 120 }, date: "2 months ago", trend: "stable" },
      { name: "SpO2", value: 94, unit: "%", normalRange: { min: 95, max: 100 }, date: "Today", trend: "stable" },
      { name: "WBC", value: 8.2, unit: "K/uL", normalRange: { min: 4.5, max: 11 }, date: "1 month ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "3 days ago", systolicBP: 136, diastolicBP: 76, heartRate: 80, weightKg: 75 },
      { timestamp: "2 days ago", systolicBP: 138, diastolicBP: 78, heartRate: 82, weightKg: 75 },
      { timestamp: "Yesterday", systolicBP: 140, diastolicBP: 80, heartRate: 84, weightKg: 75 }
    ],
    careGoals: [
      { metric: "FEV1", target: "> 50% predicted", current: "52%", status: "on-track" },
      { metric: "Exacerbations", target: "< 2 per year", current: "1 this year", status: "on-track" },
      { metric: "SpO2 at rest", target: "> 92%", current: "94%", status: "on-track" }
    ],
    conditionDetails: [
      { name: "COPD", stage: "GOLD Stage III", severity: "Severe", keyMetric: "FEV1 52%", lastAssessment: "2 months ago" }
    ],
    provider: { name: "Dr. Patricia Adams", phone: "(555) 345-6789" },
    emergencyContact: { name: "Susan Davis", relation: "Wife", phone: "(555) 543-2109" }
  },
  steps: [
    {
      id: "copd-1",
      label: "Daily Check-in",
      messages: [
        { id: "copd-m1", sender: "ai", text: "Good morning, William! How's your breathing today compared to yesterday?", delayMs: 1800 },
        { id: "copd-m2", sender: "patient", text: "Not as good as usual. Woke up coughing quite a bit.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["increased coughing"],
        riskLevel: "yellow",
        conditionStatus: "Monitoring - increased cough reported"
      }
    },
    {
      id: "copd-2",
      label: "Cough Assessment",
      messages: [
        { id: "copd-m3", sender: "ai", text: "I'm sorry to hear that. Is the cough dry, or are you bringing up any mucus?", delayMs: 1800 },
        { id: "copd-m4", sender: "patient", text: "There's more mucus than usual. It's thicker and kind of yellowish.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["productive cough", "yellow sputum"],
        notes: "Sputum color change noted - possible infection"
      }
    },
    {
      id: "copd-3",
      label: "Breathing Assessment",
      messages: [
        { id: "copd-m5", sender: "ai", text: "That color change is important to note. On a scale of 1-10, how hard is it to breathe right now? And are you more short of breath than your usual baseline?", delayMs: 2100 },
        { id: "copd-m6", sender: "patient", text: "I'd say about a 5. Usually I'm at a 2 or 3. Walking to the kitchen left me winded.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["increased dyspnea"],
        conditionStatus: "COPD exacerbation suspected"
      }
    },
    {
      id: "copd-4",
      label: "Rescue Inhaler Check",
      messages: [
        { id: "copd-m7", sender: "ai", text: "Have you needed to use your rescue inhaler more than usual in the last 24 hours?", delayMs: 1800 },
        { id: "copd-m8", sender: "patient", text: "Yes, I've used it 4 times since last night. Usually I only need it once or twice a day.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["increased rescue inhaler use"],
        riskLevel: "red",
        conditionStatus: "Likely COPD exacerbation - escalation needed"
      }
    },
    {
      id: "copd-5",
      label: "Additional Symptoms",
      messages: [
        { id: "copd-m9", sender: "ai", text: "That's a significant increase. Do you have any fever, chest tightness, or wheezing?", delayMs: 1800 },
        { id: "copd-m10", sender: "patient", text: "I feel a bit warm but haven't checked. Definitely wheezing when I breathe out.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["possible fever", "wheezing"],
        notes: "Multiple exacerbation signs present"
      }
    },
    {
      id: "copd-6",
      label: "Oxygen Check",
      messages: [
        { id: "copd-m11", sender: "ai", text: "Do you have a pulse oximeter at home? If so, what does it show for your oxygen level?", delayMs: 1800 },
        { id: "copd-m12", sender: "patient", text: "Let me check... it says 91%.", delayMs: 1500 }
      ],
      chartDelta: { notes: "SpO2 91% - below patient's usual baseline of 94-96%" }
    },
    {
      id: "copd-7",
      label: "Escalation",
      messages: [
        { id: "copd-m13", sender: "ai", text: "William, based on everything you've told me - the yellow mucus, increased breathing difficulty, more rescue inhaler use, and oxygen at 91% - I'm contacting your pulmonologist's office now. You may need a course of steroids or antibiotics.", delayMs: 2700 },
        { id: "copd-m14", sender: "patient", text: "I was hoping it wouldn't come to that, but I trust your judgment.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Pulmonology notified for urgent evaluation" }
    },
    {
      id: "copd-8",
      label: "Safety Instructions",
      messages: [
        { id: "copd-m15", sender: "ai", text: "The office will call you within 2 hours. In the meantime, stay rested, use your rescue inhaler as needed, and keep checking your oxygen. If it drops below 88% or you feel much worse, call 911. Can someone stay with you today?", delayMs: 2700 },
        { id: "copd-m16", sender: "patient", text: "My wife is here. We'll wait for the call. Thank you for taking this seriously.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Awaiting pulmonology callback",
        notes: "Patient has support person present. Safety instructions given."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 5: Hypertension
// ============================================================================
const scenarioHypertension: DemoScenario = {
  id: "hypertension",
  name: "Hypertension",
  description: "Managing a blood pressure spike with medication adherence issues",
  initialChart: {
    name: "Linda Johnson",
    age: 58,
    conditions: ["Hypertension", "Pre-diabetes"],
    currentRisk: "green",
    vitals: { systolicBP: 128, diastolicBP: 82, weightKg: 78, heartRate: 70 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Lisinopril", dosage: "20mg", frequency: "Once daily", adherence: "partial" },
      { name: "Amlodipine", dosage: "5mg", frequency: "Once daily", adherence: "good" },
      { name: "Hydrochlorothiazide", dosage: "25mg", frequency: "Once daily", adherence: "partial" }
    ],
    allergies: [],
    labResults: [
      { name: "Potassium", value: 4.1, unit: "mEq/L", normalRange: { min: 3.5, max: 5.0 }, date: "2 weeks ago", trend: "stable" },
      { name: "Creatinine", value: 0.9, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "2 weeks ago", trend: "stable" },
      { name: "Fasting Glucose", value: 108, unit: "mg/dL", normalRange: { min: 70, max: 100 }, date: "2 weeks ago", trend: "up" }
    ],
    vitalHistory: [
      { timestamp: "4 days ago", systolicBP: 132, diastolicBP: 84, heartRate: 72, weightKg: 78 },
      { timestamp: "3 days ago", systolicBP: 128, diastolicBP: 82, heartRate: 70, weightKg: 78 },
      { timestamp: "2 days ago", systolicBP: 134, diastolicBP: 86, heartRate: 74, weightKg: 78.5 },
      { timestamp: "Yesterday", systolicBP: 142, diastolicBP: 88, heartRate: 72, weightKg: 78 }
    ],
    careGoals: [
      { metric: "Blood Pressure", target: "< 130/80", current: "128/82", status: "on-track" },
      { metric: "Fasting Glucose", target: "< 100 mg/dL", current: "108 mg/dL", status: "needs-attention" },
      { metric: "Weight", target: "< 75 kg", current: "78 kg", status: "needs-attention" }
    ],
    conditionDetails: [
      { name: "Hypertension", stage: "Stage 2", severity: "Moderate", keyMetric: "128/82 mmHg", lastAssessment: "2 weeks ago" },
      { name: "Pre-diabetes", severity: "Mild", keyMetric: "FG 108 mg/dL", lastAssessment: "2 weeks ago" }
    ],
    provider: { name: "Dr. Robert Kim", phone: "(555) 456-7891" },
    emergencyContact: { name: "Michael Johnson", relation: "Husband", phone: "(555) 321-0987" }
  },
  steps: [
    {
      id: "htn-1",
      label: "Morning Check",
      messages: [
        { id: "htn-m1", sender: "ai", text: "Good morning, Linda! Time for your daily BP check. What are your numbers today?", delayMs: 1800 },
        { id: "htn-m2", sender: "patient", text: "Hi! It's reading 158/96 this morning.", delayMs: 1500 }
      ],
      chartDelta: {
        vitals: { systolicBP: 158, diastolicBP: 96 },
        riskLevel: "yellow",
        conditionStatus: "Elevated blood pressure",
        notes: "BP significantly above target"
      }
    },
    {
      id: "htn-2",
      label: "Recheck",
      messages: [
        { id: "htn-m3", sender: "ai", text: "That's higher than your usual. Let's make sure it's accurate. Please sit quietly for 5 minutes, then check again on your other arm.", delayMs: 2100 },
        { id: "htn-m4", sender: "patient", text: "Okay, checked again. It's 155/94 on my left arm.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Repeat reading confirms elevation" }
    },
    {
      id: "htn-3",
      label: "Symptom Assessment",
      messages: [
        { id: "htn-m5", sender: "ai", text: "Still elevated. Are you experiencing any headache, dizziness, chest pain, or vision changes?", delayMs: 1800 },
        { id: "htn-m6", sender: "patient", text: "I do have a mild headache, but I thought it was just from poor sleep.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["headache"],
        conditionStatus: "Elevated BP with symptoms"
      }
    },
    {
      id: "htn-4",
      label: "Medication Review",
      messages: [
        { id: "htn-m7", sender: "ai", text: "Headaches can sometimes be related to high blood pressure. Have you taken your lisinopril today?", delayMs: 1800 },
        { id: "htn-m8", sender: "patient", text: "Actually... I ran out two days ago and haven't picked up my refill yet.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["medication non-adherence"],
        riskLevel: "red",
        conditionStatus: "BP spike due to missed medication",
        notes: "Patient out of lisinopril for 2 days"
      }
    },
    {
      id: "htn-5",
      label: "Urgency Assessment",
      messages: [
        { id: "htn-m9", sender: "ai", text: "That explains the spike. Missing BP medication can cause readings to jump. Is there any way you can get to the pharmacy today to pick up your refill?", delayMs: 2100 },
        { id: "htn-m10", sender: "patient", text: "I can go this afternoon. I didn't realize it was that important to not miss doses.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Patient planning to refill medication today" }
    },
    {
      id: "htn-6",
      label: "Lifestyle Factors",
      messages: [
        { id: "htn-m11", sender: "ai", text: "That's great. In the meantime, avoid salty foods and caffeine today. Have you had anything high in sodium recently, or been under extra stress?", delayMs: 2100 },
        { id: "htn-m12", sender: "patient", text: "Work has been stressful. And I did have Chinese takeout last night - probably loaded with salt.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["dietary sodium excess", "stress"],
        notes: "Contributing factors: high sodium meal, work stress"
      }
    },
    {
      id: "htn-7",
      label: "Monitoring Plan",
      messages: [
        { id: "htn-m13", sender: "ai", text: "Both of those can raise BP. Once you get your medication, take it right away. Check your BP again tonight before bed and tomorrow morning. If it stays above 160/100 or you develop severe headache, chest pain, or vision problems, seek immediate care.", delayMs: 2700 },
        { id: "htn-m14", sender: "patient", text: "I will. I feel bad for letting it slip like this.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Monitoring plan established" }
    },
    {
      id: "htn-8",
      label: "Encouragement & Education",
      messages: [
        { id: "htn-m15", sender: "ai", text: "Don't be hard on yourself - it happens! The important thing is we caught it. Would you like me to set up automatic refill reminders so this doesn't happen again?", delayMs: 2100 },
        { id: "htn-m16", sender: "patient", text: "Yes please, that would be really helpful. Thanks for not making me feel bad about it.", delayMs: 1500 }
      ],
      chartDelta: {
        riskLevel: "yellow",
        conditionStatus: "Medication refill pending - close monitoring",
        notes: "Set up refill reminder system. Patient receptive."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 6: Chronic Kidney Disease (CKD)
// ============================================================================
const scenarioCKD: DemoScenario = {
  id: "ckd",
  name: "Chronic Kidney Disease",
  description: "Managing fluid retention and dietary sodium in CKD",
  initialChart: {
    name: "James Wilson",
    age: 65,
    conditions: ["CKD Stage 3", "Type 2 Diabetes", "Hypertension"],
    currentRisk: "green",
    vitals: { systolicBP: 132, diastolicBP: 80, weightKg: 85, heartRate: 68 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Losartan", dosage: "50mg", frequency: "Once daily", adherence: "good" },
      { name: "Furosemide", dosage: "20mg", frequency: "Once daily", adherence: "good" },
      { name: "Metformin", dosage: "500mg", frequency: "Twice daily", adherence: "good" },
      { name: "Sodium Bicarbonate", dosage: "650mg", frequency: "Twice daily", adherence: "partial" }
    ],
    allergies: ["Iodine contrast dye"],
    labResults: [
      { name: "eGFR", value: 42, unit: "mL/min", normalRange: { min: 90, max: 120 }, date: "1 week ago", trend: "stable" },
      { name: "Creatinine", value: 1.8, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "1 week ago", trend: "stable" },
      { name: "Potassium", value: 4.8, unit: "mEq/L", normalRange: { min: 3.5, max: 5.0 }, date: "1 week ago", trend: "up" },
      { name: "HbA1c", value: 7.4, unit: "%", normalRange: { min: 4, max: 5.6 }, date: "1 month ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "5 days ago", systolicBP: 130, diastolicBP: 78, heartRate: 66, weightKg: 85 },
      { timestamp: "3 days ago", systolicBP: 134, diastolicBP: 82, heartRate: 70, weightKg: 86 },
      { timestamp: "Yesterday", systolicBP: 138, diastolicBP: 84, heartRate: 68, weightKg: 86.5 }
    ],
    careGoals: [
      { metric: "eGFR", target: "> 40 mL/min", current: "42 mL/min", status: "on-track" },
      { metric: "Blood Pressure", target: "< 130/80", current: "132/80", status: "needs-attention" },
      { metric: "Daily Sodium", target: "< 2000mg", current: "~2200mg", status: "needs-attention" },
      { metric: "HbA1c", target: "< 7.0%", current: "7.4%", status: "needs-attention" }
    ],
    conditionDetails: [
      { name: "CKD", stage: "Stage 3b", severity: "Moderate", keyMetric: "eGFR 42", lastAssessment: "1 week ago" },
      { name: "Type 2 Diabetes", severity: "Controlled", keyMetric: "A1C 7.4%", lastAssessment: "1 month ago" },
      { name: "Hypertension", severity: "Controlled", keyMetric: "132/80", lastAssessment: "1 week ago" }
    ],
    provider: { name: "Dr. Amanda Foster", phone: "(555) 567-8901" },
    emergencyContact: { name: "Margaret Wilson", relation: "Wife", phone: "(555) 432-1098" }
  },
  steps: [
    {
      id: "ckd-1",
      label: "Weekly Check-in",
      messages: [
        { id: "ckd-m1", sender: "ai", text: "Hi James! It's time for your weekly kidney health check. How have you been feeling?", delayMs: 1800 },
        { id: "ckd-m2", sender: "patient", text: "Not bad overall, but I've noticed my shoes feel tighter lately.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["possible edema"],
        riskLevel: "yellow",
        conditionStatus: "Monitoring - possible fluid retention"
      }
    },
    {
      id: "ckd-2",
      label: "Weight Check",
      messages: [
        { id: "ckd-m3", sender: "ai", text: "Tight shoes can be a sign of swelling. Let's check your weight. What does the scale say today?", delayMs: 1800 },
        { id: "ckd-m4", sender: "patient", text: "I'm at 87.5 kg. That's up from my usual 85.", delayMs: 1500 }
      ],
      chartDelta: {
        vitals: { weightKg: 87.5 },
        notes: "Weight up 2.5 kg from baseline"
      }
    },
    {
      id: "ckd-3",
      label: "Swelling Assessment",
      messages: [
        { id: "ckd-m5", sender: "ai", text: "A 2.5 kg gain can indicate fluid retention. Can you press on your ankles and shins? Does the skin leave an indent that takes a few seconds to bounce back?", delayMs: 2100 },
        { id: "ckd-m6", sender: "patient", text: "Let me try... yes, it does leave a dent for a few seconds.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["pitting edema"],
        conditionStatus: "Fluid retention confirmed"
      }
    },
    {
      id: "ckd-4",
      label: "Diet Review",
      messages: [
        { id: "ckd-m7", sender: "ai", text: "That's called pitting edema. Let's talk about your diet this week. Have you been sticking to your low-sodium guidelines? Any restaurant meals or processed foods?", delayMs: 2100 },
        { id: "ckd-m8", sender: "patient", text: "My son visited and we went out to dinner twice. The food was probably saltier than what I cook at home.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["dietary sodium excess"],
        notes: "Patient reports eating out twice this week"
      }
    },
    {
      id: "ckd-5",
      label: "Blood Pressure Check",
      messages: [
        { id: "ckd-m9", sender: "ai", text: "Restaurant food is often high in sodium. What's your blood pressure today?", delayMs: 1800 },
        { id: "ckd-m10", sender: "patient", text: "It's 145/88. Higher than it's been.", delayMs: 1500 }
      ],
      chartDelta: {
        vitals: { systolicBP: 145, diastolicBP: 88 },
        riskLevel: "red",
        conditionStatus: "Fluid overload with elevated BP"
      }
    },
    {
      id: "ckd-6",
      label: "Symptom Check",
      messages: [
        { id: "ckd-m11", sender: "ai", text: "Your BP is elevated too. Any shortness of breath, especially when lying down, or feeling more tired than usual?", delayMs: 1800 },
        { id: "ckd-m12", sender: "patient", text: "I have been more tired. And I did wake up a bit breathless last night.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["fatigue", "nocturnal dyspnea"],
        notes: "Concerning symptoms - possible volume overload"
      }
    },
    {
      id: "ckd-7",
      label: "Clinical Escalation",
      messages: [
        { id: "ckd-m13", sender: "ai", text: "James, the combination of weight gain, swelling, high BP, and breathlessness at night concerns me. With your kidney condition, fluid can build up and strain your heart. I'm contacting your nephrologist now.", delayMs: 2700 },
        { id: "ckd-m14", sender: "patient", text: "Is it serious? Should I go to the ER?", delayMs: 1500 }
      ],
      chartDelta: { notes: "Nephrology contacted for urgent review" }
    },
    {
      id: "ckd-8",
      label: "Guidance",
      messages: [
        { id: "ckd-m15", sender: "ai", text: "Your nephrologist will call within the hour - they may adjust your diuretic. For now: elevate your legs, avoid all added salt, and limit fluids to what's prescribed. If breathing gets significantly worse or you develop chest pain, go to the ER immediately.", delayMs: 2700 },
        { id: "ckd-m16", sender: "patient", text: "Okay, I'll wait for the call. I should have been more careful with the eating out.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Awaiting nephrology callback",
        notes: "Patient educated on fluid/sodium restriction. Family visit as precipitant."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 7: Atrial Fibrillation (AFib)
// ============================================================================
const scenarioAFib: DemoScenario = {
  id: "afib",
  name: "Atrial Fibrillation",
  description: "Detecting an AFib episode with palpitations",
  initialChart: {
    name: "Patricia Brown",
    age: 72,
    conditions: ["Atrial Fibrillation", "Hypertension"],
    currentRisk: "green",
    vitals: { systolicBP: 130, diastolicBP: 78, weightKg: 68, heartRate: 72 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Eliquis (Apixaban)", dosage: "5mg", frequency: "Twice daily", adherence: "good" },
      { name: "Metoprolol", dosage: "50mg", frequency: "Twice daily", adherence: "good" },
      { name: "Lisinopril", dosage: "10mg", frequency: "Once daily", adherence: "good" }
    ],
    allergies: ["Warfarin (bleeding)"],
    labResults: [
      { name: "INR", value: 1.1, unit: "", normalRange: { min: 0.9, max: 1.1 }, date: "N/A (on Eliquis)", trend: "stable" },
      { name: "Creatinine", value: 1.0, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "1 month ago", trend: "stable" },
      { name: "TSH", value: 2.1, unit: "mIU/L", normalRange: { min: 0.4, max: 4.0 }, date: "3 months ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "3 days ago", systolicBP: 128, diastolicBP: 76, heartRate: 70, weightKg: 68 },
      { timestamp: "2 days ago", systolicBP: 130, diastolicBP: 78, heartRate: 72, weightKg: 68 },
      { timestamp: "Yesterday", systolicBP: 132, diastolicBP: 80, heartRate: 74, weightKg: 68 }
    ],
    careGoals: [
      { metric: "Heart Rate", target: "60-100 bpm", current: "72 bpm", status: "on-track" },
      { metric: "Blood Pressure", target: "< 130/80", current: "130/78", status: "on-track" },
      { metric: "Anticoagulation", target: "100% adherence", current: "Good", status: "on-track" }
    ],
    conditionDetails: [
      { name: "Atrial Fibrillation", severity: "Paroxysmal", keyMetric: "CHA₂DS₂-VASc: 4", lastAssessment: "1 month ago" },
      { name: "Hypertension", severity: "Controlled", keyMetric: "130/78", lastAssessment: "Yesterday" }
    ],
    provider: { name: "Dr. Steven Lee", phone: "(555) 678-9012" },
    emergencyContact: { name: "David Brown", relation: "Son", phone: "(555) 210-9876" }
  },
  steps: [
    {
      id: "afib-1",
      label: "Afternoon Check",
      messages: [
        { id: "afib-m1", sender: "ai", text: "Hi Patricia! Just checking in. How are you feeling this afternoon?", delayMs: 1800 },
        { id: "afib-m2", sender: "patient", text: "Hi dear. Actually, my heart feels a bit funny today.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["cardiac symptoms reported"],
        riskLevel: "yellow",
        conditionStatus: "Investigating cardiac symptoms"
      }
    },
    {
      id: "afib-2",
      label: "Symptom Details",
      messages: [
        { id: "afib-m3", sender: "ai", text: "Can you describe what you mean by 'funny'? Is your heart racing, skipping beats, or fluttering?", delayMs: 1800 },
        { id: "afib-m4", sender: "patient", text: "It's like fluttering. Very irregular. It started about an hour ago.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["palpitations", "irregular heartbeat"],
        notes: "Symptoms onset ~1 hour ago"
      }
    },
    {
      id: "afib-3",
      label: "Pulse Check",
      messages: [
        { id: "afib-m5", sender: "ai", text: "With your AFib history, this is important to track. Can you check your pulse for 30 seconds? Count the beats and note if the rhythm feels regular or irregular.", delayMs: 2100 },
        { id: "afib-m6", sender: "patient", text: "I counted 55 beats in 30 seconds, so that's 110. And it's very jumpy - not regular at all.", delayMs: 1500 }
      ],
      chartDelta: {
        vitals: { heartRate: 110 },
        riskLevel: "red",
        conditionStatus: "AFib episode - rapid ventricular rate"
      }
    },
    {
      id: "afib-4",
      label: "Associated Symptoms",
      messages: [
        { id: "afib-m7", sender: "ai", text: "110 with an irregular rhythm sounds like your AFib is acting up. Are you having any chest pain, severe shortness of breath, dizziness, or feeling like you might faint?", delayMs: 2100 },
        { id: "afib-m8", sender: "patient", text: "A little lightheaded when I stand up. No chest pain though.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["lightheadedness", "orthostatic symptoms"],
        notes: "No chest pain - good sign"
      }
    },
    {
      id: "afib-5",
      label: "Triggers",
      messages: [
        { id: "afib-m9", sender: "ai", text: "Please stay seated or lying down for now. Did anything trigger this? Extra caffeine, alcohol, stress, or did you miss your rate control medication?", delayMs: 2100 },
        { id: "afib-m10", sender: "patient", text: "I had an extra cup of coffee this morning. And I've been worrying about my daughter - she's having surgery next week.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["caffeine excess", "emotional stress"],
        notes: "Triggers identified: caffeine, stress about family"
      }
    },
    {
      id: "afib-6",
      label: "Medication Check",
      messages: [
        { id: "afib-m11", sender: "ai", text: "Both caffeine and stress can trigger AFib episodes. Have you taken your metoprolol and blood thinner today?", delayMs: 1800 },
        { id: "afib-m12", sender: "patient", text: "Yes, I took both this morning with breakfast.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Medications taken as prescribed" }
    },
    {
      id: "afib-7",
      label: "Action Plan",
      messages: [
        { id: "afib-m13", sender: "ai", text: "Good. Since you're having an episode with rapid rate, I'm going to have your cardiologist's office call you. They may have you come in or take an extra dose of metoprolol. Keep resting and try slow, deep breaths.", delayMs: 2700 },
        { id: "afib-m14", sender: "patient", text: "Should I be very worried? This has happened before but it still scares me.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Cardiology notified" }
    },
    {
      id: "afib-8",
      label: "Reassurance",
      messages: [
        { id: "afib-m15", sender: "ai", text: "It's understandable to feel scared, but you're doing everything right by telling me. You're on blood thinners which protect against stroke - the main risk of AFib. The office will call within 30 minutes. If you develop chest pain, severe breathlessness, or feel faint, call 911.", delayMs: 2700 },
        { id: "afib-m16", sender: "patient", text: "Okay, I'll rest and wait for the call. Thank you for taking care of me.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "AFib episode - awaiting cardiology callback",
        notes: "Patient reassured. Resting at home with phone nearby."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 8: Asthma
// ============================================================================
const scenarioAsthma: DemoScenario = {
  id: "asthma",
  name: "Asthma",
  description: "Managing asthma trigger exposure and peak flow monitoring",
  initialChart: {
    name: "Emily Martinez",
    age: 34,
    conditions: ["Asthma", "Allergic Rhinitis"],
    currentRisk: "green",
    vitals: { systolicBP: 118, diastolicBP: 74, weightKg: 62, heartRate: 72 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Fluticasone (Flovent)", dosage: "110mcg", frequency: "2 puffs twice daily", adherence: "good" },
      { name: "Albuterol (rescue)", dosage: "90mcg", frequency: "As needed", adherence: "good" },
      { name: "Cetirizine", dosage: "10mg", frequency: "Once daily", adherence: "good" },
      { name: "Montelukast", dosage: "10mg", frequency: "Once daily at bedtime", adherence: "partial" }
    ],
    allergies: ["Dust mites", "Pollen", "Cat dander"],
    labResults: [
      { name: "Peak Flow", value: 420, unit: "L/min", normalRange: { min: 380, max: 500 }, date: "Yesterday", trend: "stable" },
      { name: "IgE", value: 180, unit: "IU/mL", normalRange: { min: 0, max: 100 }, date: "6 months ago", trend: "stable" },
      { name: "Eosinophils", value: 5.2, unit: "%", normalRange: { min: 1, max: 4 }, date: "6 months ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "3 days ago", systolicBP: 116, diastolicBP: 72, heartRate: 70, weightKg: 62 },
      { timestamp: "2 days ago", systolicBP: 118, diastolicBP: 74, heartRate: 72, weightKg: 62 },
      { timestamp: "Yesterday", systolicBP: 120, diastolicBP: 76, heartRate: 74, weightKg: 62 }
    ],
    careGoals: [
      { metric: "Peak Flow", target: "> 400 L/min (green zone)", current: "420 L/min", status: "on-track" },
      { metric: "Rescue Inhaler Use", target: "< 2x per week", current: "1x this week", status: "on-track" },
      { metric: "Nighttime Symptoms", target: "0 per month", current: "1 last month", status: "on-track" }
    ],
    conditionDetails: [
      { name: "Asthma", severity: "Moderate Persistent", keyMetric: "Peak Flow 420", lastAssessment: "3 months ago" },
      { name: "Allergic Rhinitis", severity: "Seasonal", keyMetric: "Well-controlled", lastAssessment: "3 months ago" }
    ],
    provider: { name: "Dr. Jennifer Walsh", phone: "(555) 789-0123" },
    emergencyContact: { name: "Marco Martinez", relation: "Husband", phone: "(555) 098-7654" }
  },
  steps: [
    {
      id: "asthma-1",
      label: "Morning Check",
      messages: [
        { id: "asthma-m1", sender: "ai", text: "Good morning, Emily! How's your breathing today? Have you done your peak flow reading?", delayMs: 1800 },
        { id: "asthma-m2", sender: "patient", text: "Morning! Peak flow is 380 - that's a bit lower than my usual 420.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Peak flow 380 L/min (baseline 420) - 90% of personal best",
        riskLevel: "yellow",
        conditionStatus: "Peak flow in yellow zone"
      }
    },
    {
      id: "asthma-2",
      label: "Symptom Check",
      messages: [
        { id: "asthma-m3", sender: "ai", text: "That's about 90% of your personal best, which puts you in the yellow zone. Any chest tightness, coughing, or wheezing?", delayMs: 1800 },
        { id: "asthma-m4", sender: "patient", text: "Some chest tightness and I coughed a lot during the night.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["chest tightness", "nocturnal cough"]
      }
    },
    {
      id: "asthma-3",
      label: "Trigger Investigation",
      messages: [
        { id: "asthma-m5", sender: "ai", text: "Nighttime coughing is a warning sign. Have you been exposed to any triggers? Pollen is high this week, and I noticed the air quality index is elevated in your area.", delayMs: 2100 },
        { id: "asthma-m6", sender: "patient", text: "I was gardening yesterday afternoon. And my neighbor was burning leaves.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["trigger exposure - pollen", "trigger exposure - smoke"],
        notes: "Multiple trigger exposures yesterday"
      }
    },
    {
      id: "asthma-4",
      label: "Medication Review",
      messages: [
        { id: "asthma-m7", sender: "ai", text: "That combination could definitely trigger symptoms. Are you taking your daily controller inhaler (fluticasone) regularly?", delayMs: 1800 },
        { id: "asthma-m8", sender: "patient", text: "I've been good about it - morning and night. But I did need my albuterol twice last night.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["increased rescue inhaler use"],
        notes: "Used rescue inhaler 2x overnight"
      }
    },
    {
      id: "asthma-5",
      label: "Action Plan Review",
      messages: [
        { id: "asthma-m9", sender: "ai", text: "Needing your rescue inhaler at night is a sign your asthma isn't fully controlled. According to your action plan, when you're in the yellow zone, you should take 2 puffs of albuterol and recheck your peak flow in 20 minutes. Have you done that today?", delayMs: 2400 },
        { id: "asthma-m10", sender: "patient", text: "Not yet, just woke up. Let me do that now.", delayMs: 1200 }
      ],
      chartDelta: { notes: "Following yellow zone action plan" }
    },
    {
      id: "asthma-6",
      label: "Post-Treatment Check",
      messages: [
        { id: "asthma-m11", sender: "ai", text: "Great. Let me know your peak flow after the albuterol.", delayMs: 1800 },
        { id: "asthma-m12", sender: "patient", text: "It's now 400. Chest feels better too.", delayMs: 1500 }
      ],
      chartDelta: {
        riskLevel: "yellow",
        conditionStatus: "Responding to rescue medication",
        notes: "Peak flow improved to 400 (95%) after albuterol"
      }
    },
    {
      id: "asthma-7",
      label: "Plan for the Day",
      messages: [
        { id: "asthma-m13", sender: "ai", text: "Good response! Since you needed extra rescue treatment, I'd recommend staying indoors today with windows closed. The air quality should improve by tomorrow. Keep your rescue inhaler with you and check peak flow again at lunch and bedtime.", delayMs: 2700 },
        { id: "asthma-m14", sender: "patient", text: "Good advice. I was thinking of going for a run but I'll skip it today.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Patient advised to avoid outdoor exercise today" }
    },
    {
      id: "asthma-8",
      label: "Follow-up Plan",
      messages: [
        { id: "asthma-m15", sender: "ai", text: "Smart decision! If your peak flow drops below 350 or you need your rescue inhaler more than 3 times today, let me know immediately. If this pattern continues for 2-3 days, we may need to discuss adding a short course of oral steroids with your doctor.", delayMs: 2700 },
        { id: "asthma-m16", sender: "patient", text: "Got it. I'll be careful and check in with you later. Thanks!", delayMs: 1500 }
      ],
      chartDelta: {
        riskLevel: "green",
        conditionStatus: "Yellow zone - monitoring closely",
        notes: "Patient educated on action plan. Will recheck peak flow throughout day."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 9: Depression / Mental Health
// ============================================================================
const scenarioDepression: DemoScenario = {
  id: "depression",
  name: "Depression / Mental Health",
  description: "Mood screening and sleep assessment using PHQ-9 questions",
  initialChart: {
    name: "Michael Taylor",
    age: 45,
    conditions: ["Major Depression", "Generalized Anxiety"],
    currentRisk: "green",
    vitals: { systolicBP: 122, diastolicBP: 78, weightKg: 82, heartRate: 74 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Sertraline", dosage: "100mg", frequency: "Once daily", adherence: "good" },
      { name: "Buspirone", dosage: "10mg", frequency: "Twice daily", adherence: "partial" },
      { name: "Trazodone", dosage: "50mg", frequency: "At bedtime as needed", adherence: "partial" }
    ],
    allergies: [],
    labResults: [
      { name: "TSH", value: 2.4, unit: "mIU/L", normalRange: { min: 0.4, max: 4.0 }, date: "3 months ago", trend: "stable" },
      { name: "Vitamin D", value: 28, unit: "ng/mL", normalRange: { min: 30, max: 100 }, date: "3 months ago", trend: "up" },
      { name: "B12", value: 450, unit: "pg/mL", normalRange: { min: 200, max: 900 }, date: "3 months ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "1 week ago", systolicBP: 120, diastolicBP: 76, heartRate: 72, weightKg: 81 },
      { timestamp: "3 days ago", systolicBP: 122, diastolicBP: 78, heartRate: 74, weightKg: 82 },
      { timestamp: "Yesterday", systolicBP: 124, diastolicBP: 80, heartRate: 76, weightKg: 82 }
    ],
    careGoals: [
      { metric: "PHQ-9 Score", target: "< 5 (remission)", current: "12 (moderate)", status: "needs-attention" },
      { metric: "GAD-7 Score", target: "< 5", current: "8 (mild)", status: "needs-attention" },
      { metric: "Sleep Hours", target: "7-8 hours", current: "~5 hours", status: "critical" }
    ],
    conditionDetails: [
      { name: "Major Depression", severity: "Moderate", keyMetric: "PHQ-9: 12", lastAssessment: "2 weeks ago" },
      { name: "Generalized Anxiety", severity: "Mild", keyMetric: "GAD-7: 8", lastAssessment: "2 weeks ago" }
    ],
    provider: { name: "Dr. Lisa Chen", phone: "(555) 890-1234" },
    emergencyContact: { name: "Sarah Taylor", relation: "Wife", phone: "(555) 987-6541" }
  },
  steps: [
    {
      id: "dep-1",
      label: "Weekly Check-in",
      messages: [
        { id: "dep-m1", sender: "ai", text: "Hi Michael, it's time for our weekly check-in. How has your mood been over the past few days?", delayMs: 1800 },
        { id: "dep-m2", sender: "patient", text: "Honestly, not great. It's been a rough week.", delayMs: 1500 }
      ],
      chartDelta: {
        riskLevel: "yellow",
        conditionStatus: "Mood symptoms reported"
      }
    },
    {
      id: "dep-2",
      label: "Interest Assessment",
      messages: [
        { id: "dep-m3", sender: "ai", text: "I'm sorry to hear that. Let me ask you a few questions to better understand. Over the past week, how often have you had little interest or pleasure in doing things you usually enjoy?", delayMs: 2100 },
        { id: "dep-m4", sender: "patient", text: "Most days. I used to love playing guitar but I haven't touched it in two weeks.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["anhedonia"],
        notes: "PHQ-9 Q1: Anhedonia - most days"
      }
    },
    {
      id: "dep-3",
      label: "Mood Assessment",
      messages: [
        { id: "dep-m5", sender: "ai", text: "Thank you for sharing that. How about feeling down, depressed, or hopeless - how often have you felt that way?", delayMs: 1800 },
        { id: "dep-m6", sender: "patient", text: "Almost every day. There's this heaviness that won't go away.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["depressed mood"],
        notes: "PHQ-9 Q2: Depressed mood - nearly every day"
      }
    },
    {
      id: "dep-4",
      label: "Sleep Assessment",
      messages: [
        { id: "dep-m7", sender: "ai", text: "That heaviness sounds really difficult. How has your sleep been? Trouble falling asleep, staying asleep, or sleeping too much?", delayMs: 2100 },
        { id: "dep-m8", sender: "patient", text: "I'm waking up at 3 or 4 AM every night and can't get back to sleep. Then I'm exhausted all day.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["early morning awakening", "fatigue"],
        notes: "PHQ-9 Q3-4: Sleep disturbance (early awakening) and fatigue"
      }
    },
    {
      id: "dep-5",
      label: "Appetite Check",
      messages: [
        { id: "dep-m9", sender: "ai", text: "Early morning awakening is tough. Has your appetite changed at all? Eating more or less than usual?", delayMs: 1800 },
        { id: "dep-m10", sender: "patient", text: "I'm not hungry much. I've probably lost a few pounds this month.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["decreased appetite"],
        vitals: { weightKg: 80 },
        notes: "PHQ-9 Q5: Poor appetite with weight loss"
      }
    },
    {
      id: "dep-6",
      label: "Safety Assessment",
      messages: [
        { id: "dep-m11", sender: "ai", text: "I want to ask you something important, and I ask everyone this: Have you had any thoughts of hurting yourself or that you'd be better off dead?", delayMs: 2400 },
        { id: "dep-m12", sender: "patient", text: "No, nothing like that. I'm just tired and sad, but not suicidal.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "PHQ-9 Q9: Denies suicidal ideation - safety screened"
      }
    },
    {
      id: "dep-7",
      label: "Treatment Check",
      messages: [
        { id: "dep-m13", sender: "ai", text: "Thank you for being honest with me. That's important. Are you still taking your sertraline every day, and when did you last see Dr. Martinez for therapy?", delayMs: 2100 },
        { id: "dep-m14", sender: "patient", text: "Yes, taking the medication. But I cancelled my last therapy appointment because I just couldn't face it.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["therapy avoidance"],
        riskLevel: "red",
        conditionStatus: "Depression worsening - care gap identified"
      }
    },
    {
      id: "dep-8",
      label: "Care Coordination",
      messages: [
        { id: "dep-m15", sender: "ai", text: "It's common to want to avoid things when you're feeling low, but therapy is really important right now. Based on what you've shared, your depression seems to be worsening. I'd like to reach out to Dr. Martinez's office to reschedule your appointment and let your psychiatrist know about this week. Is that okay?", delayMs: 2700 },
        { id: "dep-m16", sender: "patient", text: "Yeah, that's probably a good idea. I know I need to go back.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Depression exacerbation - care team notified",
        notes: "PHQ-9 indicates worsening. Coordinating with therapy and psychiatry. Patient agreeable to care."
      }
    },
    {
      id: "dep-9",
      label: "Immediate Support",
      messages: [
        { id: "dep-m17", sender: "ai", text: "I'll set that up today. In the meantime, try to do one small thing you used to enjoy - even just holding your guitar. And remember, you can reach out to me anytime, or call 988 if you ever need to talk to someone right away. I'll check in with you in a couple of days.", delayMs: 2700 },
        { id: "dep-m18", sender: "patient", text: "Thank you. It helps to talk about it. Maybe I'll pick up the guitar tonight.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Behavioral activation encouraged. Crisis resources provided. Follow-up in 2 days."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 10: Chronic Pain
// ============================================================================
const scenarioChronicPain: DemoScenario = {
  id: "chronic_pain",
  name: "Chronic Pain",
  description: "Managing a pain flare-up and activity limitations",
  initialChart: {
    name: "Susan Anderson",
    age: 52,
    conditions: ["Chronic Low Back Pain", "Fibromyalgia"],
    currentRisk: "green",
    vitals: { systolicBP: 126, diastolicBP: 82, weightKg: 72, heartRate: 76 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Duloxetine", dosage: "60mg", frequency: "Once daily", adherence: "good" },
      { name: "Gabapentin", dosage: "300mg", frequency: "Three times daily", adherence: "partial" },
      { name: "Meloxicam", dosage: "15mg", frequency: "Once daily", adherence: "good" },
      { name: "Cyclobenzaprine", dosage: "10mg", frequency: "At bedtime as needed", adherence: "partial" }
    ],
    allergies: ["Tramadol (nausea)", "Codeine"],
    labResults: [
      { name: "CRP", value: 1.2, unit: "mg/L", normalRange: { min: 0, max: 3 }, date: "1 month ago", trend: "stable" },
      { name: "ESR", value: 18, unit: "mm/hr", normalRange: { min: 0, max: 20 }, date: "1 month ago", trend: "stable" },
      { name: "Vitamin D", value: 32, unit: "ng/mL", normalRange: { min: 30, max: 100 }, date: "1 month ago", trend: "up" }
    ],
    vitalHistory: [
      { timestamp: "4 days ago", systolicBP: 124, diastolicBP: 80, heartRate: 74, weightKg: 72 },
      { timestamp: "2 days ago", systolicBP: 126, diastolicBP: 82, heartRate: 76, weightKg: 72 },
      { timestamp: "Yesterday", systolicBP: 128, diastolicBP: 84, heartRate: 78, weightKg: 72 }
    ],
    careGoals: [
      { metric: "Average Pain Level", target: "< 4/10", current: "5/10", status: "needs-attention" },
      { metric: "Daily Steps", target: "> 5000", current: "3200", status: "needs-attention" },
      { metric: "Sleep Quality", target: "Good", current: "Fair", status: "needs-attention" }
    ],
    conditionDetails: [
      { name: "Chronic Low Back Pain", severity: "Moderate", keyMetric: "Avg pain 5/10", lastAssessment: "1 month ago" },
      { name: "Fibromyalgia", severity: "Moderate", keyMetric: "11/18 tender points", lastAssessment: "3 months ago" }
    ],
    provider: { name: "Dr. Kevin Park", phone: "(555) 901-2345" },
    emergencyContact: { name: "Robert Anderson", relation: "Husband", phone: "(555) 876-5430" }
  },
  steps: [
    {
      id: "pain-1",
      label: "Daily Check-in",
      messages: [
        { id: "pain-m1", sender: "ai", text: "Good morning, Susan. How's your pain level today on a scale of 0 to 10?", delayMs: 1800 },
        { id: "pain-m2", sender: "patient", text: "It's at a 7 today. Higher than it's been all week.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["pain level 7/10"],
        riskLevel: "yellow",
        conditionStatus: "Pain flare-up reported"
      }
    },
    {
      id: "pain-2",
      label: "Pain Location",
      messages: [
        { id: "pain-m3", sender: "ai", text: "I'm sorry you're having a rough day. Is this your usual back pain, or are you feeling it somewhere new?", delayMs: 1800 },
        { id: "pain-m4", sender: "patient", text: "Mostly my lower back, but it's shooting down my left leg today.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["radiating pain to left leg"],
        notes: "New radicular component to pain"
      }
    },
    {
      id: "pain-3",
      label: "Red Flag Check",
      messages: [
        { id: "pain-m5", sender: "ai", text: "Pain going down your leg is important to note. I need to ask: do you have any numbness, tingling, weakness in that leg, or any problems with bladder or bowel control?", delayMs: 2100 },
        { id: "pain-m6", sender: "patient", text: "Some tingling in my foot, but no weakness or bathroom issues.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["paresthesias left foot"],
        notes: "Radiculopathy symptoms - no cauda equina red flags"
      }
    },
    {
      id: "pain-4",
      label: "Trigger Assessment",
      messages: [
        { id: "pain-m7", sender: "ai", text: "Okay, that's reassuring that there's no weakness or bladder changes. Did anything trigger this flare? Lifting, unusual activity, stress, or poor sleep?", delayMs: 2100 },
        { id: "pain-m8", sender: "patient", text: "I helped my daughter move apartments this weekend. Probably did too much lifting.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["activity-related flare"],
        notes: "Trigger: heavy lifting over weekend"
      }
    },
    {
      id: "pain-5",
      label: "Self-Management Check",
      messages: [
        { id: "pain-m9", sender: "ai", text: "Moving is hard work! What have you tried so far for the pain - ice, heat, your medications, stretches?", delayMs: 1800 },
        { id: "pain-m10", sender: "patient", text: "I took my gabapentin. Tried the heating pad for a bit. The stretches hurt too much to do right now.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Using heat and medication. Stretches limited by pain." }
    },
    {
      id: "pain-6",
      label: "Function Assessment",
      messages: [
        { id: "pain-m11", sender: "ai", text: "It's okay to ease up on stretches during a flare. How is the pain affecting your daily activities? Can you walk, sit, take care of yourself?", delayMs: 2100 },
        { id: "pain-m12", sender: "patient", text: "Walking is okay for short distances. Sitting for more than 20 minutes is really uncomfortable. I had to call out of work today.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["limited sitting tolerance", "missed work"],
        riskLevel: "yellow",
        conditionStatus: "Pain flare affecting function"
      }
    },
    {
      id: "pain-7",
      label: "Management Guidance",
      messages: [
        { id: "pain-m13", sender: "ai", text: "I understand. For today, alternate between gentle walking and lying down with a pillow under your knees. Ice for 20 minutes on, 20 off may help with inflammation from the lifting. If the tingling gets worse or you develop weakness, let me know right away.", delayMs: 2700 },
        { id: "pain-m14", sender: "patient", text: "Okay, I can do that. Should I take anything else for pain?", delayMs: 1500 }
      ],
      chartDelta: { notes: "Activity pacing and ice recommended" }
    },
    {
      id: "pain-8",
      label: "Medication Discussion",
      messages: [
        { id: "pain-m15", sender: "ai", text: "Your prescription allows for an extra gabapentin during flares - check if you're due for another dose. Over-the-counter anti-inflammatories like ibuprofen can help too if your doctor has approved them. If you're still at a 7 or higher tomorrow, I'll message your care team about possibly getting you in for an evaluation.", delayMs: 2700 },
        { id: "pain-m16", sender: "patient", text: "That sounds good. Hopefully it calms down by tomorrow. I'll try the ice and take it easy.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Pain flare - self-management plan in place",
        notes: "Monitoring. Will escalate if no improvement in 24 hours."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 11: Post-Op Recovery (Hip Replacement)
// ============================================================================
const scenarioPostOpHip: DemoScenario = {
  id: "postop_hip",
  name: "Post-Op Hip Recovery",
  description: "Monitoring surgical recovery and mobility progress after hip replacement",
  initialChart: {
    name: "George Thompson",
    age: 69,
    conditions: ["Post Total Hip Replacement", "Osteoarthritis"],
    currentRisk: "green",
    vitals: { systolicBP: 134, diastolicBP: 78, weightKg: 88, heartRate: 72 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Acetaminophen", dosage: "1000mg", frequency: "Every 6 hours", adherence: "good" },
      { name: "Oxycodone", dosage: "5mg", frequency: "Every 4-6 hours as needed", adherence: "good" },
      { name: "Enoxaparin", dosage: "40mg", frequency: "Once daily (DVT prophylaxis)", adherence: "good" },
      { name: "Docusate", dosage: "100mg", frequency: "Twice daily", adherence: "good" }
    ],
    allergies: ["NSAIDs (GI bleed history)"],
    labResults: [
      { name: "Hemoglobin", value: 10.8, unit: "g/dL", normalRange: { min: 12, max: 16 }, date: "2 days ago", trend: "up" },
      { name: "WBC", value: 9.2, unit: "K/uL", normalRange: { min: 4.5, max: 11 }, date: "2 days ago", trend: "down" },
      { name: "Creatinine", value: 1.1, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "2 days ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "Day 2 Post-Op", systolicBP: 140, diastolicBP: 82, heartRate: 84, weightKg: 89 },
      { timestamp: "Day 3 Post-Op", systolicBP: 138, diastolicBP: 80, heartRate: 78, weightKg: 88.5 },
      { timestamp: "Day 4 Post-Op", systolicBP: 136, diastolicBP: 78, heartRate: 74, weightKg: 88 }
    ],
    careGoals: [
      { metric: "Pain Control", target: "< 4/10", current: "5/10", status: "needs-attention" },
      { metric: "Physical Therapy", target: "2x daily", current: "2x daily", status: "on-track" },
      { metric: "Walking Distance", target: "> 100 feet", current: "75 feet", status: "on-track" }
    ],
    conditionDetails: [
      { name: "Total Hip Replacement", severity: "Day 5 Post-Op", keyMetric: "Right hip", lastAssessment: "Today" },
      { name: "Osteoarthritis", severity: "Severe (pre-op)", keyMetric: "Surgical treatment", lastAssessment: "N/A" }
    ],
    provider: { name: "Dr. Marcus Williams", phone: "(555) 012-3456" },
    emergencyContact: { name: "Betty Thompson", relation: "Wife", phone: "(555) 765-4329" }
  },
  steps: [
    {
      id: "postop-1",
      label: "Day 5 Post-Op Check",
      messages: [
        { id: "postop-m1", sender: "ai", text: "Good morning, George! It's day 5 since your hip replacement. How are you feeling today?", delayMs: 1800 },
        { id: "postop-m2", sender: "patient", text: "Morning! Sore but better than yesterday. Actually slept a few hours last night.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Day 5 post-op: Sleep improving, pain manageable"
      }
    },
    {
      id: "postop-2",
      label: "Pain Assessment",
      messages: [
        { id: "postop-m3", sender: "ai", text: "Good sleep is so important for healing! What's your pain level today, and are you staying ahead of it with your pain medications?", delayMs: 1800 },
        { id: "postop-m4", sender: "patient", text: "About a 4 out of 10. I'm taking the Tylenol every 6 hours and only needed one pain pill overnight.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["pain 4/10 - well controlled"],
        notes: "Decreasing opioid use - good sign"
      }
    },
    {
      id: "postop-3",
      label: "Incision Check",
      messages: [
        { id: "postop-m5", sender: "ai", text: "Great pain management! Let's check on your incision. Does the area around it look red, feel very warm, or have any drainage?", delayMs: 2100 },
        { id: "postop-m6", sender: "patient", text: "There's still some bruising, which they said was normal. A tiny bit of clear drainage on the dressing, but no red streaks or pus.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Incision: expected bruising, minimal serous drainage, no signs of infection"
      }
    },
    {
      id: "postop-4",
      label: "DVT Prevention",
      messages: [
        { id: "postop-m7", sender: "ai", text: "That all sounds normal. Very important question: are you doing your ankle pumps and wearing your compression stockings? Any calf pain, swelling, or warmth in either leg?", delayMs: 2100 },
        { id: "postop-m8", sender: "patient", text: "Doing the ankle pumps every hour like they said. Stockings are on. My surgical leg is a bit swollen but not the other one.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["expected surgical leg swelling"],
        notes: "DVT precautions followed. Swelling expected post-operatively."
      }
    },
    {
      id: "postop-5",
      label: "Mobility Check",
      messages: [
        { id: "postop-m9", sender: "ai", text: "Some swelling in the surgical leg is normal at this stage. How's your mobility? Are you using your walker and getting up to move around?", delayMs: 1800 },
        { id: "postop-m10", sender: "patient", text: "Yes, I've walked to the kitchen and back about 4 times today. Even made it to the mailbox with my wife spotting me.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Mobility progressing well - walking with walker, supervised"
      }
    },
    {
      id: "postop-6",
      label: "Precautions Review",
      messages: [
        { id: "postop-m11", sender: "ai", text: "Excellent progress, George! You're doing great. Quick reminder: are you remembering to follow your hip precautions? No bending past 90 degrees, crossing your legs, or twisting?", delayMs: 2100 },
        { id: "postop-m12", sender: "patient", text: "My wife made sure we have the raised toilet seat and the grabber for picking things up. Trying to be careful.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Hip precautions in place - adaptive equipment being used"
      }
    },
    {
      id: "postop-7",
      label: "Therapy Preparation",
      messages: [
        { id: "postop-m13", sender: "ai", text: "You have a great support system! Your home physical therapy is scheduled to start tomorrow. The therapist will teach you more exercises to build strength. Any concerns about that?", delayMs: 2100 },
        { id: "postop-m14", sender: "patient", text: "Looking forward to it, actually. I want to get back to my golf game eventually!", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Patient motivated - PT begins tomorrow"
      }
    },
    {
      id: "postop-8",
      label: "Warning Signs Review",
      messages: [
        { id: "postop-m15", sender: "ai", text: "Golf is a great goal to work toward! Remember, call your surgeon's office or go to the ER if you develop: fever over 101°F, increasing redness or drainage from incision, sudden severe pain, or any signs of blood clots like calf pain or shortness of breath. Otherwise, I'll check in with you tomorrow. Keep up the great work!", delayMs: 2700 },
        { id: "postop-m16", sender: "patient", text: "Got it. Thanks for checking on me - it's reassuring to have someone keeping track.", delayMs: 1500 }
      ],
      chartDelta: {
        riskLevel: "green",
        conditionStatus: "Post-op day 5 - recovering well",
        notes: "Progressing as expected. Warning signs reviewed. Home PT starting day 6."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 12: Cancer - Chemotherapy Side Effects
// ============================================================================
const scenarioCancerChemo: DemoScenario = {
  id: "cancer_chemo",
  name: "Cancer - Chemo Side Effects",
  description: "Monitoring chemotherapy side effects including nausea and fever watch",
  initialChart: {
    name: "Nancy White",
    age: 56,
    conditions: ["Breast Cancer", "Chemotherapy"],
    currentRisk: "green",
    vitals: { systolicBP: 118, diastolicBP: 72, weightKg: 65, heartRate: 80 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Ondansetron", dosage: "8mg", frequency: "Every 8 hours as needed", adherence: "good" },
      { name: "Dexamethasone", dosage: "4mg", frequency: "Twice daily (days 1-3)", adherence: "good" },
      { name: "Prochlorperazine", dosage: "10mg", frequency: "Every 6 hours as needed", adherence: "partial" },
      { name: "Filgrastim", dosage: "300mcg", frequency: "Daily (days 3-10)", adherence: "good" }
    ],
    allergies: ["Metoclopramide (dystonia)"],
    labResults: [
      { name: "WBC", value: 3.2, unit: "K/uL", normalRange: { min: 4.5, max: 11 }, date: "Yesterday", trend: "down" },
      { name: "ANC", value: 1.8, unit: "K/uL", normalRange: { min: 1.5, max: 8 }, date: "Yesterday", trend: "down" },
      { name: "Hemoglobin", value: 10.5, unit: "g/dL", normalRange: { min: 12, max: 16 }, date: "Yesterday", trend: "stable" },
      { name: "Platelets", value: 145, unit: "K/uL", normalRange: { min: 150, max: 400 }, date: "Yesterday", trend: "down" }
    ],
    vitalHistory: [
      { timestamp: "Day 1 Post-Chemo", systolicBP: 116, diastolicBP: 70, heartRate: 78, weightKg: 65.5 },
      { timestamp: "Day 2 Post-Chemo", systolicBP: 118, diastolicBP: 72, heartRate: 80, weightKg: 65 },
      { timestamp: "Day 3 Post-Chemo", systolicBP: 120, diastolicBP: 74, heartRate: 82, weightKg: 64.5 }
    ],
    careGoals: [
      { metric: "ANC", target: "> 1.5 K/uL", current: "1.8 K/uL", status: "on-track" },
      { metric: "Weight Loss", target: "< 5% from baseline", current: "2% loss", status: "on-track" },
      { metric: "Fever Watch", target: "Temp < 100.4°F", current: "98.6°F", status: "on-track" }
    ],
    conditionDetails: [
      { name: "Breast Cancer", stage: "Stage IIA", severity: "Moderate", keyMetric: "Cycle 3/6 AC-T", lastAssessment: "3 days ago" }
    ],
    provider: { name: "Dr. Maria Santos", phone: "(555) 123-4568" },
    emergencyContact: { name: "John White", relation: "Husband", phone: "(555) 654-3211" }
  },
  steps: [
    {
      id: "chemo-1",
      label: "Day 3 Post-Chemo",
      messages: [
        { id: "chemo-m1", sender: "ai", text: "Hi Nancy, it's day 3 after your chemo treatment. This is often when side effects peak. How are you holding up?", delayMs: 1800 },
        { id: "chemo-m2", sender: "patient", text: "Hi. Pretty rough today, honestly. Very tired and nauseous.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["fatigue", "nausea"],
        riskLevel: "yellow",
        conditionStatus: "Post-chemo side effects"
      }
    },
    {
      id: "chemo-2",
      label: "Nausea Assessment",
      messages: [
        { id: "chemo-m3", sender: "ai", text: "I'm sorry you're feeling rough. Let's talk about the nausea first. Have you been able to eat or drink anything? Any vomiting?", delayMs: 1800 },
        { id: "chemo-m4", sender: "patient", text: "I've had some crackers and ginger ale. Threw up once this morning but kept down the anti-nausea pill after.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["vomiting x1"],
        notes: "Tolerating small amounts orally. Anti-emetic kept down."
      }
    },
    {
      id: "chemo-3",
      label: "Medication Check",
      messages: [
        { id: "chemo-m5", sender: "ai", text: "Good that the anti-nausea medication stayed down. Are you taking the ondansetron on schedule, or only when you feel sick?", delayMs: 1800 },
        { id: "chemo-m6", sender: "patient", text: "I was waiting until I felt nauseous. Should I be taking it regularly?", delayMs: 1500 }
      ],
      chartDelta: { notes: "Education needed on scheduled anti-emetic dosing" }
    },
    {
      id: "chemo-4",
      label: "Medication Education",
      messages: [
        { id: "chemo-m7", sender: "ai", text: "Yes - it works better to prevent nausea than to treat it once it starts. Take it every 8 hours for the first few days after chemo, even if you feel okay. You can also add the Compazine if ondansetron alone isn't enough. Let's make sure you stay ahead of it.", delayMs: 2700 },
        { id: "chemo-m8", sender: "patient", text: "Oh, I didn't realize that. I'll start taking it on schedule.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Patient educated on scheduled anti-emetic regimen" }
    },
    {
      id: "chemo-5",
      label: "Temperature Check",
      messages: [
        { id: "chemo-m9", sender: "ai", text: "Very important: have you checked your temperature today? Fever during chemo can be a medical emergency because your immune system is weakened.", delayMs: 2100 },
        { id: "chemo-m10", sender: "patient", text: "Let me check... it's 99.8°F.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["low-grade fever 99.8F"],
        riskLevel: "yellow",
        notes: "Temperature slightly elevated - monitoring closely"
      }
    },
    {
      id: "chemo-6",
      label: "Fever Protocol",
      messages: [
        { id: "chemo-m11", sender: "ai", text: "That's slightly elevated. Please check it again in 2 hours. If it reaches 100.4°F or higher, you need to call the oncology nurse line immediately - that's considered a fever during chemo and may require urgent evaluation and antibiotics. Do you have that number handy?", delayMs: 2700 },
        { id: "chemo-m12", sender: "patient", text: "Yes, it's on my fridge. I'll check again in 2 hours.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Fever precautions reviewed. Patient to recheck temp in 2 hours." }
    },
    {
      id: "chemo-7",
      label: "Other Symptoms",
      messages: [
        { id: "chemo-m13", sender: "ai", text: "Good. Any mouth sores, diarrhea, or unusual bleeding or bruising? These are other important things to watch for.", delayMs: 1800 },
        { id: "chemo-m14", sender: "patient", text: "My mouth feels a bit sensitive but no sores yet. No other issues.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["mouth sensitivity"],
        notes: "Possible early mucositis - monitoring"
      }
    },
    {
      id: "chemo-8",
      label: "Self-Care & Follow-up",
      messages: [
        { id: "chemo-m15", sender: "ai", text: "Keep rinsing with the salt water mouth rinse they gave you - it can help prevent sores. Try to sip fluids throughout the day to stay hydrated. I'll check back in with you this evening to see how your temperature is doing. You're doing great - day 3-4 is usually the hardest, and it should start improving after that.", delayMs: 2700 },
        { id: "chemo-m16", sender: "patient", text: "Thank you for the encouragement. It helps to know this is expected and temporary.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Chemo day 3 - expected side effects, monitoring fever",
        notes: "Patient supported. Evening follow-up scheduled. Fever protocol in place."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 13: Pregnancy - Gestational Diabetes
// ============================================================================
const scenarioPregnancyGD: DemoScenario = {
  id: "pregnancy_gd",
  name: "Gestational Diabetes",
  description: "Blood sugar monitoring during pregnancy",
  initialChart: {
    name: "Jennifer Lee",
    age: 32,
    conditions: ["Gestational Diabetes", "Pregnancy 28 weeks"],
    currentRisk: "green",
    vitals: { systolicBP: 116, diastolicBP: 72, weightKg: 72, heartRate: 84 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Prenatal Vitamins", dosage: "1 tablet", frequency: "Once daily", adherence: "good" },
      { name: "Iron Supplement", dosage: "65mg", frequency: "Once daily", adherence: "good" }
    ],
    allergies: [],
    labResults: [
      { name: "HbA1c", value: 5.8, unit: "%", normalRange: { min: 4, max: 5.6 }, date: "2 weeks ago", trend: "stable" },
      { name: "Fasting Glucose", value: 92, unit: "mg/dL", normalRange: { min: 70, max: 95 }, date: "Yesterday", trend: "up" },
      { name: "Hemoglobin", value: 11.2, unit: "g/dL", normalRange: { min: 11, max: 14 }, date: "2 weeks ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "Week 26", systolicBP: 112, diastolicBP: 70, heartRate: 80, weightKg: 70 },
      { timestamp: "Week 27", systolicBP: 114, diastolicBP: 72, heartRate: 82, weightKg: 71 },
      { timestamp: "Week 28", systolicBP: 116, diastolicBP: 72, heartRate: 84, weightKg: 72 }
    ],
    careGoals: [
      { metric: "Fasting Glucose", target: "< 95 mg/dL", current: "92 mg/dL", status: "on-track" },
      { metric: "1-hr Post-Meal", target: "< 140 mg/dL", current: "132 mg/dL", status: "on-track" },
      { metric: "2-hr Post-Meal", target: "< 120 mg/dL", current: "115 mg/dL", status: "on-track" }
    ],
    conditionDetails: [
      { name: "Gestational Diabetes", severity: "Diet-controlled", keyMetric: "A1C 5.8%", lastAssessment: "2 weeks ago" },
      { name: "Pregnancy", stage: "28 weeks", keyMetric: "Normal growth", lastAssessment: "Last week" }
    ],
    provider: { name: "Dr. Rachel Kim", phone: "(555) 234-5679" },
    emergencyContact: { name: "David Lee", relation: "Husband", phone: "(555) 543-2101" }
  },
  steps: [
    {
      id: "gd-1",
      label: "Morning Check-in",
      messages: [
        { id: "gd-m1", sender: "ai", text: "Good morning, Jennifer! How are you and baby doing today? Ready to review your blood sugar numbers?", delayMs: 1800 },
        { id: "gd-m2", sender: "patient", text: "Morning! We're good. Baby's been kicking up a storm. I have my log ready.", delayMs: 1500 }
      ],
      chartDelta: { notes: "28 weeks gestation, good fetal movement reported" }
    },
    {
      id: "gd-2",
      label: "Fasting Review",
      messages: [
        { id: "gd-m3", sender: "ai", text: "Love hearing about the kicks! What was your fasting blood sugar this morning before breakfast?", delayMs: 1800 },
        { id: "gd-m4", sender: "patient", text: "It was 98. That's the third day in a row it's been in the high 90s.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Fasting glucose 98 mg/dL - slightly above target of <95",
        riskLevel: "yellow",
        conditionStatus: "Fasting glucose trending above target"
      }
    },
    {
      id: "gd-3",
      label: "Pattern Discussion",
      messages: [
        { id: "gd-m5", sender: "ai", text: "I see you've been tracking consistently - that's great! Those fasting numbers are just a bit above our goal of under 95. This is actually pretty common as pregnancy progresses. What time are you eating your evening snack?", delayMs: 2400 },
        { id: "gd-m6", sender: "patient", text: "I've been having it around 8 PM, then going to bed around 10.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Evening snack at 8 PM, sleep at 10 PM" }
    },
    {
      id: "gd-4",
      label: "Snack Adjustment",
      messages: [
        { id: "gd-m7", sender: "ai", text: "Try having a small protein-rich snack right before bed, around 10 PM - like cheese with a few crackers or a handful of nuts. This can help keep your blood sugar more stable overnight. What are your after-meal numbers looking like?", delayMs: 2400 },
        { id: "gd-m8", sender: "patient", text: "Those are better. After breakfast usually 115-120, after lunch around 110, after dinner sometimes 130.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Post-meal readings: mostly within target (<140 at 1hr)",
        riskLevel: "green"
      }
    },
    {
      id: "gd-5",
      label: "Dinner Analysis",
      messages: [
        { id: "gd-m9", sender: "ai", text: "Breakfast and lunch numbers look perfect! The 130 after dinner is okay, but let's see if we can fine-tune it. What are you typically having for dinner?", delayMs: 2100 },
        { id: "gd-m10", sender: "patient", text: "Last night was pasta with chicken and salad. I tried to keep the pasta portion small.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Dietary review - patient portion-conscious" }
    },
    {
      id: "gd-6",
      label: "Dietary Tips",
      messages: [
        { id: "gd-m11", sender: "ai", text: "Good thinking on the portion! Pasta can spike blood sugar more than other carbs. Try switching to whole grain pasta, or even better, substitute half with extra vegetables or try zucchini noodles. Eating the protein and veggies first before the carbs can also help.", delayMs: 2700 },
        { id: "gd-m12", sender: "patient", text: "I didn't know the order mattered! I'll try that.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Dietary education provided - carb ordering strategy" }
    },
    {
      id: "gd-7",
      label: "Activity Check",
      messages: [
        { id: "gd-m13", sender: "ai", text: "Yes, it can make a real difference! Are you able to take a short walk after meals? Even 10-15 minutes helps your body process the sugar.", delayMs: 1800 },
        { id: "gd-m14", sender: "patient", text: "I've been doing a walk after lunch but I'm usually too tired after dinner. Maybe I can try to push through.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Post-meal walking after lunch. Barrier: fatigue in evening." }
    },
    {
      id: "gd-8",
      label: "Plan & Encouragement",
      messages: [
        { id: "gd-m15", sender: "ai", text: "Listen to your body - pregnancy fatigue is real! Even just standing and doing dishes or light housework after dinner counts. Your OB appointment is next week, right? They'll review your log and may discuss whether any medication adjustments are needed for those fasting numbers. Overall, you're doing a wonderful job managing this!", delayMs: 2700 },
        { id: "gd-m16", sender: "patient", text: "Yes, next Thursday. Thanks for all the tips - this is manageable with help!", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "GDM - mostly controlled, fasting numbers borderline",
        notes: "OB appointment next week. Strategies given for fasting glucose and post-dinner readings."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 14: Fall Risk / Elderly Care
// ============================================================================
const scenarioElderlyFall: DemoScenario = {
  id: "elderly_fall",
  name: "Fall Risk / Elderly Care",
  description: "Assessing balance issues and home safety in an elderly patient",
  initialChart: {
    name: "Dorothy Harris",
    age: 82,
    conditions: ["Osteoporosis", "Mild Cognitive Impairment", "History of Falls"],
    currentRisk: "green",
    vitals: { systolicBP: 138, diastolicBP: 72, weightKg: 58, heartRate: 68 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Alendronate", dosage: "70mg", frequency: "Once weekly", adherence: "good" },
      { name: "Calcium + Vitamin D", dosage: "600mg/800IU", frequency: "Twice daily", adherence: "partial" },
      { name: "Donepezil", dosage: "5mg", frequency: "Once daily at bedtime", adherence: "good" },
      { name: "Lisinopril", dosage: "10mg", frequency: "Once daily", adherence: "good" }
    ],
    allergies: [],
    labResults: [
      { name: "Vitamin D", value: 38, unit: "ng/mL", normalRange: { min: 30, max: 100 }, date: "2 months ago", trend: "up" },
      { name: "Calcium", value: 9.2, unit: "mg/dL", normalRange: { min: 8.5, max: 10.5 }, date: "2 months ago", trend: "stable" },
      { name: "Creatinine", value: 1.0, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "2 months ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "1 week ago", systolicBP: 142, diastolicBP: 74, heartRate: 66, weightKg: 58 },
      { timestamp: "3 days ago", systolicBP: 140, diastolicBP: 72, heartRate: 68, weightKg: 58 },
      { timestamp: "Yesterday", systolicBP: 138, diastolicBP: 72, heartRate: 68, weightKg: 58 }
    ],
    careGoals: [
      { metric: "Falls", target: "0 in past 30 days", current: "0", status: "on-track" },
      { metric: "Vitamin D Level", target: "> 30 ng/mL", current: "38 ng/mL", status: "on-track" },
      { metric: "Daily Walking", target: "> 15 minutes", current: "~10 minutes", status: "needs-attention" }
    ],
    conditionDetails: [
      { name: "Osteoporosis", severity: "Moderate", keyMetric: "T-score -2.8", lastAssessment: "6 months ago" },
      { name: "Mild Cognitive Impairment", severity: "Stable", keyMetric: "MMSE 24/30", lastAssessment: "3 months ago" },
      { name: "Fall History", severity: "High Risk", keyMetric: "2 falls in past year", lastAssessment: "Ongoing" }
    ],
    provider: { name: "Dr. William Chen", phone: "(555) 345-6780" },
    emergencyContact: { name: "Robert Harris", relation: "Son", phone: "(555) 432-1097" }
  },
  steps: [
    {
      id: "fall-1",
      label: "Daily Check-in",
      messages: [
        { id: "fall-m1", sender: "ai", text: "Good afternoon, Dorothy! How are you doing today? Did you sleep well?", delayMs: 1800 },
        { id: "fall-m2", sender: "patient", text: "Hello dear. I'm alright. Got up a few times in the night for the bathroom though.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["nocturia"],
        notes: "Multiple nighttime bathroom trips - fall risk"
      }
    },
    {
      id: "fall-2",
      label: "Nighttime Safety",
      messages: [
        { id: "fall-m3", sender: "ai", text: "Getting up at night can be tricky. Are you turning on lights when you get up, or using the nightlights we talked about?", delayMs: 1800 },
        { id: "fall-m4", sender: "patient", text: "The nightlight in the hallway helps. But I sometimes try not to turn on the bathroom light so I can get back to sleep easier.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["inadequate nighttime lighting"],
        riskLevel: "yellow",
        conditionStatus: "Fall risk - nighttime"
      }
    },
    {
      id: "fall-3",
      label: "Safety Counseling",
      messages: [
        { id: "fall-m5", sender: "ai", text: "I understand wanting to get back to sleep, but please do turn on the bathroom light. A fall in the dark could be very serious with your osteoporosis. Maybe we can get you a dim red nightlight for the bathroom that won't be as jarring?", delayMs: 2400 },
        { id: "fall-m6", sender: "patient", text: "That's a good idea. My daughter can pick one up.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Plan: dim bathroom nightlight" }
    },
    {
      id: "fall-4",
      label: "Balance Check",
      messages: [
        { id: "fall-m7", sender: "ai", text: "Perfect. Now, have you felt dizzy or unsteady at all lately? Any near-falls or times you had to grab onto something?", delayMs: 1800 },
        { id: "fall-m8", sender: "patient", text: "Well, I did feel a bit woozy when I stood up quickly yesterday morning.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["orthostatic symptoms"],
        notes: "Reports dizziness on standing"
      }
    },
    {
      id: "fall-5",
      label: "Orthostatic Assessment",
      messages: [
        { id: "fall-m9", sender: "ai", text: "That woozy feeling when standing up can be from your blood pressure dropping temporarily. Are you remembering to sit on the edge of the bed for a minute before standing up?", delayMs: 2100 },
        { id: "fall-m10", sender: "patient", text: "I try to, but sometimes I forget when I'm in a rush to get to the bathroom.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["rushing to bathroom"],
        conditionStatus: "Fall risk - orthostatic hypotension + urgency"
      }
    },
    {
      id: "fall-6",
      label: "Practical Solutions",
      messages: [
        { id: "fall-m11", sender: "ai", text: "The rushing is concerning because that's when falls happen. Has your doctor talked to you about keeping a bedside commode? It would be much safer than hurrying to the bathroom at night.", delayMs: 2400 },
        { id: "fall-m12", sender: "patient", text: "I don't love the idea, but I suppose safety comes first.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Discussed bedside commode option. Patient receptive if reluctant." }
    },
    {
      id: "fall-7",
      label: "Activity Check",
      messages: [
        { id: "fall-m13", sender: "ai", text: "Your safety is what matters most. On a positive note - have you been doing those chair exercises we talked about? They help with strength and balance.", delayMs: 1800 },
        { id: "fall-m14", sender: "patient", text: "I did them twice this week with the video my daughter set up. My legs do feel a bit stronger.", delayMs: 1500 }
      ],
      chartDelta: {
        riskLevel: "yellow",
        notes: "Engaging with exercise program - positive"
      }
    },
    {
      id: "fall-8",
      label: "Care Plan",
      messages: [
        { id: "fall-m15", sender: "ai", text: "That's wonderful, Dorothy! Keep it up - even twice a week helps. I'm going to let your care team know about the dizziness on standing so they can check your blood pressure and medications. Is your daughter visiting this week to help with the nightlight?", delayMs: 2700 },
        { id: "fall-m16", sender: "patient", text: "Yes, she comes every Saturday. I'll add it to the list. Thank you for looking after me.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Fall risk - environmental modifications in progress",
        notes: "Orthostatic symptoms reported to care team. Family support active. Exercise program ongoing."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 15: Medication Review / Polypharmacy
// ============================================================================
const scenarioMedicationReview: DemoScenario = {
  id: "medication_review",
  name: "Medication Review - Polypharmacy",
  description: "Reviewing multiple medications and tracking side effects",
  initialChart: {
    name: "Richard Clark",
    age: 74,
    conditions: ["Hypertension", "Type 2 Diabetes", "Atrial Fibrillation", "GERD", "BPH"],
    currentRisk: "green",
    vitals: { systolicBP: 128, diastolicBP: 76, weightKg: 84, heartRate: 68 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Metoprolol", dosage: "50mg", frequency: "Twice daily", adherence: "good" },
      { name: "Lisinopril", dosage: "20mg", frequency: "Once daily", adherence: "good" },
      { name: "Metformin", dosage: "1000mg", frequency: "Twice daily", adherence: "good" },
      { name: "Warfarin", dosage: "5mg", frequency: "Once daily", adherence: "good" },
      { name: "Omeprazole", dosage: "20mg", frequency: "Once daily", adherence: "partial" },
      { name: "Tamsulosin", dosage: "0.4mg", frequency: "Once daily", adherence: "good" }
    ],
    allergies: ["Sulfa drugs"],
    labResults: [
      { name: "INR", value: 2.4, unit: "", normalRange: { min: 2, max: 3 }, date: "3 days ago", trend: "stable" },
      { name: "HbA1c", value: 7.1, unit: "%", normalRange: { min: 4, max: 5.6 }, date: "2 months ago", trend: "down" },
      { name: "Creatinine", value: 1.2, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "2 months ago", trend: "stable" },
      { name: "Potassium", value: 4.5, unit: "mEq/L", normalRange: { min: 3.5, max: 5.0 }, date: "2 months ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "1 week ago", systolicBP: 132, diastolicBP: 78, heartRate: 66, weightKg: 84 },
      { timestamp: "4 days ago", systolicBP: 130, diastolicBP: 76, heartRate: 68, weightKg: 84 },
      { timestamp: "Yesterday", systolicBP: 128, diastolicBP: 76, heartRate: 68, weightKg: 84 }
    ],
    careGoals: [
      { metric: "INR", target: "2.0 - 3.0", current: "2.4", status: "on-track" },
      { metric: "Blood Pressure", target: "< 130/80", current: "128/76", status: "on-track" },
      { metric: "HbA1c", target: "< 7.5%", current: "7.1%", status: "on-track" }
    ],
    conditionDetails: [
      { name: "Hypertension", severity: "Controlled", keyMetric: "128/76", lastAssessment: "Yesterday" },
      { name: "Type 2 Diabetes", severity: "Controlled", keyMetric: "A1C 7.1%", lastAssessment: "2 months ago" },
      { name: "Atrial Fibrillation", severity: "Rate-controlled", keyMetric: "HR 68", lastAssessment: "Yesterday" },
      { name: "GERD", severity: "Mild", keyMetric: "Controlled on PPI", lastAssessment: "3 months ago" },
      { name: "BPH", severity: "Moderate", keyMetric: "Improved flow", lastAssessment: "3 months ago" }
    ],
    provider: { name: "Dr. Sandra Miller", phone: "(555) 456-7892" },
    emergencyContact: { name: "Patricia Clark", relation: "Wife", phone: "(555) 321-0986" }
  },
  steps: [
    {
      id: "med-1",
      label: "Check-in",
      messages: [
        { id: "med-m1", sender: "ai", text: "Good morning, Richard! It's time for our weekly medication check-in. How are you feeling with your medications this week?", delayMs: 1800 },
        { id: "med-m2", sender: "patient", text: "Morning. Mostly fine, but I've been feeling more tired than usual lately.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["fatigue"],
        riskLevel: "yellow",
        conditionStatus: "Investigating fatigue - possible medication effect"
      }
    },
    {
      id: "med-2",
      label: "Fatigue Assessment",
      messages: [
        { id: "med-m3", sender: "ai", text: "Fatigue can sometimes be related to medications. Let me ask - when did this tiredness start? Any changes to your routine or medications recently?", delayMs: 2100 },
        { id: "med-m4", sender: "patient", text: "Maybe about two weeks ago? That's around when Dr. Patel increased my metoprolol dose.", delayMs: 1500 }
      ],
      chartDelta: {
        notes: "Fatigue onset correlates with metoprolol dose increase 2 weeks ago"
      }
    },
    {
      id: "med-3",
      label: "Medication Connection",
      messages: [
        { id: "med-m5", sender: "ai", text: "That's helpful information. Metoprolol - your heart rate medication - can sometimes cause fatigue, especially after a dose increase. Is the tiredness throughout the day, or worse at certain times?", delayMs: 2100 },
        { id: "med-m6", sender: "patient", text: "Worst in the morning and early afternoon. By evening I feel a bit better.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Fatigue pattern: worse AM/early PM, better in evening" }
    },
    {
      id: "med-4",
      label: "Vital Signs Check",
      messages: [
        { id: "med-m7", sender: "ai", text: "That pattern can fit with beta-blocker effects. Can you check your blood pressure and heart rate for me right now?", delayMs: 1800 },
        { id: "med-m8", sender: "patient", text: "Let me grab the monitor... Blood pressure is 118/70, heart rate is 54.", delayMs: 1500 }
      ],
      chartDelta: {
        vitals: { systolicBP: 118, diastolicBP: 70, heartRate: 54 },
        notes: "HR 54 - bradycardia, may be contributing to fatigue"
      }
    },
    {
      id: "med-5",
      label: "Heart Rate Discussion",
      messages: [
        { id: "med-m9", sender: "ai", text: "Your blood pressure is good, but your heart rate of 54 is on the lower end. For some people, that can cause fatigue. I'll flag this for your doctor. Are you having any dizziness, especially when standing?", delayMs: 2400 },
        { id: "med-m10", sender: "patient", text: "A little bit if I stand up too fast. I just figured it was an age thing.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["orthostatic dizziness"],
        riskLevel: "yellow",
        conditionStatus: "Likely medication side effects - needs review"
      }
    },
    {
      id: "med-6",
      label: "Full Medication Review",
      messages: [
        { id: "med-m11", sender: "ai", text: "It could be the medication. Let me confirm your current medications: metoprolol, lisinopril, metformin, warfarin, omeprazole, and tamsulosin. Is that everything? Any new supplements or over-the-counter medications?", delayMs: 2400 },
        { id: "med-m12", sender: "patient", text: "That's right. Oh, and I started taking a sleep supplement with melatonin about a month ago since I was having trouble sleeping.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["OTC use not previously documented"],
        notes: "Patient taking melatonin supplement - not in chart"
      }
    },
    {
      id: "med-7",
      label: "Supplement Interaction",
      messages: [
        { id: "med-m13", sender: "ai", text: "Thank you for mentioning that - it's important we know about supplements too. Melatonin can sometimes interact with blood pressure medications and make you more drowsy during the day. How much are you taking and what time?", delayMs: 2400 },
        { id: "med-m14", sender: "patient", text: "5 mg at bedtime. The bottle said it was natural so I didn't think it mattered.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Taking melatonin 5mg qhs - potential interaction with antihypertensives" }
    },
    {
      id: "med-8",
      label: "Action Plan",
      messages: [
        { id: "med-m15", sender: "ai", text: "Natural doesn't always mean no interactions. 5mg is actually a higher dose - most people do well with 1-3mg. Between the melatonin, the metoprolol increase, and your low heart rate, we've found some things to discuss with Dr. Patel. I'm sending a message to the office now with these findings so they can review your medications.", delayMs: 2700 },
        { id: "med-m16", sender: "patient", text: "I had no idea all these things could connect. Thanks for figuring this out.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Polypharmacy review needed - fatigue likely medication-related",
        notes: "Findings sent to Dr. Patel: bradycardia 54, fatigue, orthostatic symptoms post-metoprolol increase + melatonin interaction. Recommend medication review."
      }
    }
  ]
};

// ============================================================================
// SCENARIO 16: Statin Side Effects (AI Insight)
// ============================================================================
const scenarioStatinSideEffects: DemoScenario = {
  id: "statin_side_effects",
  name: "Statin Side Effects",
  description: "AI detects pattern of muscle pain after taking atorvastatin",
  initialChart: {
    name: "Barbara Mitchell",
    age: 67,
    conditions: ["High Cholesterol", "Atorvastatin 20mg daily"],
    currentRisk: "green",
    vitals: { systolicBP: 128, diastolicBP: 78, weightKg: 68, heartRate: 70 },
    symptoms: [],
    notes: [],
    medications: [
      { name: "Atorvastatin", dosage: "20mg", frequency: "Once daily at bedtime", adherence: "good" },
      { name: "Aspirin", dosage: "81mg", frequency: "Once daily", adherence: "good" },
      { name: "Calcium + Vitamin D", dosage: "600mg/400IU", frequency: "Twice daily", adherence: "partial" }
    ],
    allergies: ["Codeine"],
    labResults: [
      { name: "LDL", value: 95, unit: "mg/dL", normalRange: { min: 0, max: 100 }, date: "3 months ago", trend: "down" },
      { name: "Total Cholesterol", value: 185, unit: "mg/dL", normalRange: { min: 0, max: 200 }, date: "3 months ago", trend: "down" },
      { name: "CK (Creatine Kinase)", value: 180, unit: "U/L", normalRange: { min: 30, max: 200 }, date: "6 months ago", trend: "stable" }
    ],
    careGoals: [
      { metric: "LDL Cholesterol", target: "< 100 mg/dL", current: "95 mg/dL", status: "on-track" },
      { metric: "Total Cholesterol", target: "< 200 mg/dL", current: "185 mg/dL", status: "on-track" }
    ],
    conditionDetails: [
      { name: "Hyperlipidemia", severity: "Controlled", keyMetric: "LDL 95", lastAssessment: "3 months ago" }
    ],
    provider: { name: "Dr. James Park", phone: "(555) 456-7890" },
    emergencyContact: { name: "Tom Mitchell", relation: "Husband", phone: "(555) 654-3210" },
    timeline: []
  },
  steps: [
    {
      id: "statin-1",
      label: "Day 1 Check-in",
      messages: [
        { id: "statin-m1", sender: "ai", text: "Good morning, Barbara! This is your Chrona care assistant. How are you feeling today?", delayMs: 1800 },
        { id: "statin-m2", sender: "patient", text: "Hi! I'm okay, though my legs have been a bit sore lately.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["leg soreness"],
        conditionStatus: "Day 1 - Leg discomfort reported"
      }
    },
    {
      id: "statin-2",
      label: "Medication Timing",
      messages: [
        { id: "statin-m3", sender: "ai", text: "I'm sorry to hear that. Can you tell me when you typically take your atorvastatin?", delayMs: 1800 },
        { id: "statin-m4", sender: "patient", text: "I take it with breakfast, around 8 AM every day.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Atorvastatin taken at 8 AM with breakfast" }
    },
    {
      id: "statin-3",
      label: "Symptom Timing",
      messages: [
        { id: "statin-m5", sender: "ai", text: "And when do you usually notice the leg soreness starting?", delayMs: 1800 },
        { id: "statin-m6", sender: "patient", text: "Usually in the afternoon, around lunchtime. It lasts most of the day.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Muscle pain onset 3-4 hours post-dose" }
    },
    {
      id: "statin-4",
      label: "Day 2 Check-in",
      messages: [
        { id: "statin-m7", sender: "ai", text: "Good morning, Barbara! How are your legs feeling today?", delayMs: 1800 },
        { id: "statin-m8", sender: "patient", text: "Same as yesterday. The muscle aches started around noon again.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["muscle aches"],
        conditionStatus: "Day 2 - Muscle aches continue"
      }
    },
    {
      id: "statin-5",
      label: "Day 3 Check-in",
      messages: [
        { id: "statin-m9", sender: "ai", text: "Hi Barbara, checking in again. How are you doing today?", delayMs: 1800 },
        { id: "statin-m10", sender: "patient", text: "The leg pain is still there. It's kind of achy and uncomfortable.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["persistent leg pain"],
        conditionStatus: "Day 3 - Pain pattern consistent"
      }
    },
    {
      id: "statin-6",
      label: "Day 4 - AI Pattern Detection",
      messages: [
        { id: "statin-m11", sender: "ai", text: "Good morning! Before we chat, I wanted to share something I've noticed in your check-ins.", delayMs: 1800 },
        { id: "statin-m12", sender: "patient", text: "Oh? What's that?", delayMs: 1200 }
      ],
      chartDelta: {
        riskLevel: "yellow",
        aiInsight: {
          id: "ai-statin-1",
          type: "pattern",
          title: "Pattern Detected",
          description: "Muscle pain reported on 4/5 days, typically 3-4 hours after atorvastatin dose. This may indicate statin-related myalgia.",
          confidence: "high",
          relatedMedication: "Atorvastatin 20mg",
          relatedSymptom: "Muscle aches"
        }
      }
    },
    {
      id: "statin-7",
      label: "AI Explains Pattern",
      messages: [
        { id: "statin-m13", sender: "ai", text: "I've noticed you've reported muscle pain on 4 of the last 5 days, and it typically starts 3-4 hours after you take your atorvastatin. This pattern is worth discussing with your doctor.", delayMs: 2400 },
        { id: "statin-m14", sender: "patient", text: "I hadn't connected those two things! You think the statin might be causing it?", delayMs: 1500 }
      ],
      chartDelta: { notes: "Patient informed of medication-symptom correlation" }
    },
    {
      id: "statin-8",
      label: "Recommendation",
      messages: [
        { id: "statin-m15", sender: "ai", text: "Muscle discomfort can sometimes occur with statins. Your doctor might want to adjust your dose, try a different statin, or check your muscle enzyme levels. I'll flag this for your care team so they can follow up.", delayMs: 2400 },
        { id: "statin-m16", sender: "patient", text: "Thank you so much for catching that! I'll definitely bring it up.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Flagged for care team review",
        aiInsight: {
          id: "ai-statin-2",
          type: "recommendation",
          title: "Care Team Alert",
          description: "Recommend discussing statin alternatives or dose adjustment. Consider checking CK levels to rule out rhabdomyolysis.",
          confidence: "high",
          relatedMedication: "Atorvastatin 20mg"
        }
      }
    }
  ]
};

// ============================================================================
// SCENARIO 17: Metformin GI Issues (AI Insight)
// ============================================================================
const scenarioMetforminGI: DemoScenario = {
  id: "metformin_gi",
  name: "Metformin GI Issues",
  description: "AI correlates GI symptoms with Metformin dosing",
  initialChart: {
    name: "David Park",
    age: 58,
    conditions: ["Type 2 Diabetes", "Metformin 1000mg twice daily"],
    currentRisk: "green",
    vitals: { systolicBP: 132, diastolicBP: 82, weightKg: 88, heartRate: 76 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Metformin", dosage: "1000mg", frequency: "Twice daily with meals", adherence: "good" },
      { name: "Lisinopril", dosage: "10mg", frequency: "Once daily", adherence: "good" },
      { name: "Atorvastatin", dosage: "20mg", frequency: "Once daily at bedtime", adherence: "good" }
    ],
    allergies: [],
    labResults: [
      { name: "HbA1c", value: 7.4, unit: "%", normalRange: { min: 4, max: 5.6 }, date: "1 month ago", trend: "down" },
      { name: "Fasting Glucose", value: 128, unit: "mg/dL", normalRange: { min: 70, max: 100 }, date: "Today", trend: "stable" },
      { name: "Creatinine", value: 0.9, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "1 month ago", trend: "stable" },
      { name: "B12", value: 320, unit: "pg/mL", normalRange: { min: 200, max: 900 }, date: "1 month ago", trend: "down" }
    ],
    vitalHistory: [
      { timestamp: "3 days ago", systolicBP: 130, diastolicBP: 80, heartRate: 74, weightKg: 88 },
      { timestamp: "2 days ago", systolicBP: 132, diastolicBP: 82, heartRate: 76, weightKg: 88 },
      { timestamp: "Yesterday", systolicBP: 134, diastolicBP: 84, heartRate: 78, weightKg: 87.5 }
    ],
    careGoals: [
      { metric: "HbA1c", target: "< 7.0%", current: "7.4%", status: "needs-attention" },
      { metric: "Fasting Glucose", target: "80-130 mg/dL", current: "128 mg/dL", status: "on-track" },
      { metric: "Weight", target: "< 85 kg", current: "88 kg", status: "needs-attention" }
    ],
    conditionDetails: [
      { name: "Type 2 Diabetes", severity: "Moderate", keyMetric: "A1C 7.4%", lastAssessment: "1 month ago" }
    ],
    provider: { name: "Dr. Helen Wong", phone: "(555) 567-8902" },
    emergencyContact: { name: "Susan Park", relation: "Wife", phone: "(555) 210-9875" }
  },
  steps: [
    {
      id: "metformin-1",
      label: "Morning Check-in",
      messages: [
        { id: "metformin-m1", sender: "ai", text: "Good morning, David! How are you feeling today?", delayMs: 1800 },
        { id: "metformin-m2", sender: "patient", text: "Hi there. I'm okay, but I've been having some stomach issues.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["stomach issues"],
        conditionStatus: "GI complaints reported"
      }
    },
    {
      id: "metformin-2",
      label: "Symptom Details",
      messages: [
        { id: "metformin-m3", sender: "ai", text: "I'm sorry to hear that. Can you describe what you're experiencing?", delayMs: 1800 },
        { id: "metformin-m4", sender: "patient", text: "Mostly nausea after meals. Sometimes my stomach just feels upset.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["nausea", "stomach upset"],
        notes: "Post-meal GI discomfort"
      }
    },
    {
      id: "metformin-3",
      label: "Medication Timing",
      messages: [
        { id: "metformin-m5", sender: "ai", text: "When do you take your Metformin in relation to meals?", delayMs: 1800 },
        { id: "metformin-m6", sender: "patient", text: "I take it right after breakfast and dinner, like the bottle says.", delayMs: 1500 }
      ],
      chartDelta: { notes: "Metformin taken post-meal as directed" }
    },
    {
      id: "metformin-4",
      label: "Follow-up Day 2",
      messages: [
        { id: "metformin-m7", sender: "ai", text: "Hi David! How's your stomach feeling today?", delayMs: 1800 },
        { id: "metformin-m8", sender: "patient", text: "Still having issues. The nausea hit me again about an hour after breakfast.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["recurring nausea"],
        conditionStatus: "Day 2 - Symptoms persist"
      }
    },
    {
      id: "metformin-5",
      label: "Pattern Recognition",
      messages: [
        { id: "metformin-m9", sender: "ai", text: "I'm noticing a pattern here. The nausea seems to occur consistently after you take your Metformin with meals.", delayMs: 2100 },
        { id: "metformin-m10", sender: "patient", text: "Now that you mention it, that does seem right. I never feel sick before meals.", delayMs: 1500 }
      ],
      chartDelta: {
        riskLevel: "yellow",
        aiInsight: {
          id: "ai-metformin-1",
          type: "correlation",
          title: "Correlation Detected",
          description: "GI symptoms (nausea, stomach discomfort) consistently reported within 1-2 hours of Metformin dose. This is a common side effect, especially with immediate-release formulation.",
          confidence: "high",
          relatedMedication: "Metformin 1000mg",
          relatedSymptom: "Nausea, GI upset"
        }
      }
    },
    {
      id: "metformin-6",
      label: "Day 3 Check-in",
      messages: [
        { id: "metformin-m11", sender: "ai", text: "Good morning, David. Any stomach issues yesterday evening or this morning?", delayMs: 1800 },
        { id: "metformin-m12", sender: "patient", text: "Yes, both times after taking my medication. This is getting frustrating.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["persistent GI discomfort"],
        conditionStatus: "Day 3 - Pattern confirmed"
      }
    },
    {
      id: "metformin-7",
      label: "Extended-Release Suggestion",
      messages: [
        { id: "metformin-m13", sender: "ai", text: "I understand how frustrating this is. There's an extended-release version of Metformin that often causes fewer stomach issues. I'm going to flag this for your care team.", delayMs: 2400 },
        { id: "metformin-m14", sender: "patient", text: "That would be great! I want to keep my blood sugar controlled but this nausea is tough.", delayMs: 1500 }
      ],
      chartDelta: {
        aiInsight: {
          id: "ai-metformin-2",
          type: "recommendation",
          title: "Treatment Suggestion",
          description: "Consider discussing extended-release (XR) Metformin formulation with provider. XR version has lower incidence of GI side effects while maintaining glycemic control.",
          confidence: "high",
          relatedMedication: "Metformin 1000mg"
        }
      }
    },
    {
      id: "metformin-8",
      label: "Care Team Alert",
      messages: [
        { id: "metformin-m15", sender: "ai", text: "I've noted this for your care team. In the meantime, try taking your Metformin in the middle of your meal rather than right after - that sometimes helps. Someone will follow up with you soon.", delayMs: 2400 },
        { id: "metformin-m16", sender: "patient", text: "Thanks for the tip! I'll try that tonight. Really appreciate you tracking this.", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Flagged - Consider Metformin XR",
        notes: "Care team alerted for medication adjustment review"
      }
    }
  ]
};

// ============================================================================
// SCENARIO 18: Blood Pressure Medication Fatigue (AI Insight)
// ============================================================================
const scenarioBPFatigue: DemoScenario = {
  id: "bp_fatigue",
  name: "BP Medication Fatigue",
  description: "AI detects afternoon fatigue pattern related to BP medications",
  initialChart: {
    name: "Carol Rodriguez",
    age: 63,
    conditions: ["Hypertension", "Lisinopril 20mg + Amlodipine 5mg"],
    currentRisk: "green",
    vitals: { systolicBP: 118, diastolicBP: 72, weightKg: 72, heartRate: 68 },
    symptoms: [],
    notes: [],
    timeline: [],
    medications: [
      { name: "Lisinopril", dosage: "20mg", frequency: "Once daily in morning", adherence: "good" },
      { name: "Amlodipine", dosage: "5mg", frequency: "Once daily in morning", adherence: "good" },
      { name: "Atorvastatin", dosage: "10mg", frequency: "Once daily at bedtime", adherence: "good" }
    ],
    allergies: ["ACE inhibitor cough (mild, tolerated)"],
    labResults: [
      { name: "Potassium", value: 4.3, unit: "mEq/L", normalRange: { min: 3.5, max: 5.0 }, date: "3 weeks ago", trend: "stable" },
      { name: "Creatinine", value: 0.9, unit: "mg/dL", normalRange: { min: 0.7, max: 1.3 }, date: "3 weeks ago", trend: "stable" },
      { name: "LDL", value: 92, unit: "mg/dL", normalRange: { min: 0, max: 100 }, date: "3 weeks ago", trend: "stable" }
    ],
    vitalHistory: [
      { timestamp: "3 days ago", systolicBP: 122, diastolicBP: 76, heartRate: 70, weightKg: 72 },
      { timestamp: "2 days ago", systolicBP: 118, diastolicBP: 72, heartRate: 68, weightKg: 72 },
      { timestamp: "Yesterday", systolicBP: 114, diastolicBP: 70, heartRate: 66, weightKg: 72 }
    ],
    careGoals: [
      { metric: "Blood Pressure", target: "< 130/80", current: "118/72", status: "on-track" },
      { metric: "LDL Cholesterol", target: "< 100 mg/dL", current: "92 mg/dL", status: "on-track" }
    ],
    conditionDetails: [
      { name: "Hypertension", stage: "Stage 1", severity: "Well-controlled", keyMetric: "118/72", lastAssessment: "Yesterday" }
    ],
    provider: { name: "Dr. Thomas Garcia", phone: "(555) 678-9013" },
    emergencyContact: { name: "Miguel Rodriguez", relation: "Husband", phone: "(555) 098-7653" }
  },
  steps: [
    {
      id: "bp-1",
      label: "Morning Check-in",
      messages: [
        { id: "bp-m1", sender: "ai", text: "Good morning, Carol! This is your Chrona assistant. How are you today?", delayMs: 1800 },
        { id: "bp-m2", sender: "patient", text: "Good morning! I'm fine now, but yesterday afternoon I felt really tired.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["afternoon fatigue"],
        conditionStatus: "Day 1 - Fatigue reported"
      }
    },
    {
      id: "bp-2",
      label: "BP Reading Request",
      messages: [
        { id: "bp-m3", sender: "ai", text: "Let's check your blood pressure. Can you take a reading for me?", delayMs: 1800 },
        { id: "bp-m4", sender: "patient", text: "Sure, give me a moment... It says 116/70.", delayMs: 1800 }
      ],
      chartDelta: {
        vitals: { systolicBP: 116, diastolicBP: 70 },
        notes: "Morning BP reading: 116/70"
      }
    },
    {
      id: "bp-3",
      label: "Fatigue Details",
      messages: [
        { id: "bp-m5", sender: "ai", text: "That's good control. Tell me more about the fatigue - what time does it usually happen?", delayMs: 1800 },
        { id: "bp-m6", sender: "patient", text: "Usually around 3-4 PM. I just feel wiped out and a bit dizzy.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["dizziness"],
        notes: "Fatigue and dizziness reported 3-4 PM"
      }
    },
    {
      id: "bp-4",
      label: "Day 2 Afternoon Check",
      messages: [
        { id: "bp-m7", sender: "ai", text: "Hi Carol! It's 3:30 PM. How are you feeling right now?", delayMs: 1800 },
        { id: "bp-m8", sender: "patient", text: "Actually, I'm feeling that tired, lightheaded feeling again right now.", delayMs: 1500 }
      ],
      chartDelta: {
        symptoms: ["lightheadedness"],
        conditionStatus: "Day 2 - Symptoms during peak time"
      }
    },
    {
      id: "bp-5",
      label: "Afternoon BP Reading",
      messages: [
        { id: "bp-m9", sender: "ai", text: "Can you take your blood pressure right now while you're feeling this way?", delayMs: 1800 },
        { id: "bp-m10", sender: "patient", text: "Okay... it says 98/62. Is that too low?", delayMs: 1800 }
      ],
      chartDelta: {
        vitals: { systolicBP: 98, diastolicBP: 62 },
        riskLevel: "yellow",
        notes: "Afternoon BP drop: 98/62"
      }
    },
    {
      id: "bp-6",
      label: "AI Pattern Detection",
      messages: [
        { id: "bp-m11", sender: "ai", text: "I've noticed something important. Your blood pressure readings are lower in the afternoon, which is exactly when you're feeling fatigued and dizzy.", delayMs: 2100 },
        { id: "bp-m12", sender: "patient", text: "Oh! So my blood pressure is causing these symptoms?", delayMs: 1500 }
      ],
      chartDelta: {
        aiInsight: {
          id: "ai-bp-1",
          type: "pattern",
          title: "Pattern Detected",
          description: "Fatigue and lightheadedness reported in afternoon (3-5 PM). Blood pressure readings significantly lower during these times (98/62 vs 116/70 morning). May indicate over-treatment or timing adjustment needed.",
          confidence: "high",
          relatedMedication: "Lisinopril + Amlodipine",
          relatedSymptom: "Fatigue, dizziness"
        }
      }
    },
    {
      id: "bp-7",
      label: "Day 3 Confirmation",
      messages: [
        { id: "bp-m13", sender: "ai", text: "Good afternoon, Carol. Can you check your BP again? I want to confirm the pattern.", delayMs: 1800 },
        { id: "bp-m14", sender: "patient", text: "It's 100/64. And yes, I'm feeling tired again.", delayMs: 1500 }
      ],
      chartDelta: {
        vitals: { systolicBP: 100, diastolicBP: 64 },
        conditionStatus: "Day 3 - Pattern confirmed",
        aiInsight: {
          id: "ai-bp-2",
          type: "correlation",
          title: "Correlation Confirmed",
          description: "3-day pattern of afternoon hypotension confirmed (BP dropping from ~116/70 to ~99/63). Symptoms align with BP nadir. Current dual therapy may be providing excessive blood pressure reduction.",
          confidence: "high",
          relatedMedication: "Lisinopril + Amlodipine"
        }
      }
    },
    {
      id: "bp-8",
      label: "Recommendation",
      messages: [
        { id: "bp-m15", sender: "ai", text: "Your blood pressure is dropping too low in the afternoons, which is causing your symptoms. I'm alerting your care team - they may want to adjust your medication doses or timing.", delayMs: 2400 },
        { id: "bp-m16", sender: "patient", text: "That makes so much sense now. I'm glad we figured this out!", delayMs: 1500 }
      ],
      chartDelta: {
        conditionStatus: "Flagged for medication adjustment",
        aiInsight: {
          id: "ai-bp-3",
          type: "recommendation",
          title: "Medication Review Needed",
          description: "Consider reducing one or both BP medications. Options: reduce Amlodipine to 2.5mg, split Lisinopril dosing, or discontinue one agent. Target afternoon BP should remain above 110/65.",
          confidence: "high",
          relatedMedication: "Lisinopril + Amlodipine"
        }
      }
    }
  ]
};

// ============================================================================
// EXPORT ALL SCENARIOS
// ============================================================================
export const scenarios: DemoScenario[] = [
  scenarioCHF,
  scenarioDiabetesHypo,
  scenarioDiabetesHyper,
  scenarioCOPD,
  scenarioHypertension,
  scenarioCKD,
  scenarioAFib,
  scenarioAsthma,
  scenarioDepression,
  scenarioChronicPain,
  scenarioPostOpHip,
  scenarioCancerChemo,
  scenarioPregnancyGD,
  scenarioElderlyFall,
  scenarioMedicationReview,
  scenarioStatinSideEffects,
  scenarioMetforminGI,
  scenarioBPFatigue,
];

export const scenarioCategories = {
  "Cardiovascular": ["chf", "hypertension", "afib"],
  "Metabolic": ["diabetes_hypo", "diabetes_hyper", "ckd"],
  "Respiratory": ["copd", "asthma"],
  "Mental Health": ["depression"],
  "Musculoskeletal": ["chronic_pain", "postop_hip"],
  "Oncology": ["cancer_chemo"],
  "Specialty": ["pregnancy_gd", "elderly_fall", "medication_review"],
  "AI Insights": ["statin_side_effects", "metformin_gi", "bp_fatigue"],
};

export function getScenarioById(id: string): DemoScenario | undefined {
  return scenarios.find(s => s.id === id);
}

export function getScenariosByCategory(category: string): DemoScenario[] {
  const ids = scenarioCategories[category as keyof typeof scenarioCategories] || [];
  return scenarios.filter(s => ids.includes(s.id));
}

export default scenarios;
