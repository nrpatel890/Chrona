export type Sender = "patient" | "ai";

export interface ChatMessage {
  id: string;
  sender: Sender;
  text: string;
  delayMs?: number;
}

export interface AIInsight {
  id: string;
  type: "pattern" | "correlation" | "recommendation";
  title: string;
  description: string;
  confidence?: "low" | "medium" | "high";
  relatedMedication?: string;
  relatedSymptom?: string;
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  lastTaken?: string;
  adherence: "good" | "partial" | "poor";
}

export interface LabResult {
  name: string;
  value: number;
  unit: string;
  normalRange: { min: number; max: number };
  date: string;
  trend?: "up" | "down" | "stable";
}

export interface VitalReading {
  timestamp: string;
  systolicBP: number;
  diastolicBP: number;
  heartRate: number;
  weightKg: number;
}

export interface CareGoal {
  metric: string;
  target: string;
  current: string;
  status: "on-track" | "needs-attention" | "critical";
}

export interface ConditionDetail {
  name: string;
  severity?: string;
  stage?: string;
  keyMetric?: string;
  lastAssessment?: string;
}

export interface ChartDelta {
  vitals?: {
    systolicBP?: number;
    diastolicBP?: number;
    weightKg?: number;
    heartRate?: number;
  };
  symptoms?: string[];
  riskLevel?: "green" | "yellow" | "red";
  notes?: string;
  conditionStatus?: string;
  aiInsight?: AIInsight;
}

export interface DemoStep {
  id: string;
  messages: ChatMessage[];
  chartDelta?: ChartDelta;
  label?: string;
}

export interface TimelineEvent {
  id: string;
  timeLabel: string;
  title: string;
  description: string;
  riskLevel?: "green" | "yellow" | "red";
}

export interface PatientChartState {
  name: string;
  age: number;
  conditions: string[];
  currentRisk: "green" | "yellow" | "red";
  vitals: {
    systolicBP: number;
    diastolicBP: number;
    weightKg: number;
    heartRate: number;
  };
  symptoms: string[];
  notes: string[];
  timeline: TimelineEvent[];
  conditionStatus?: string;
  aiInsights: AIInsight[];
  // New comprehensive chart fields
  medications: Medication[];
  allergies: string[];
  labResults: LabResult[];
  vitalHistory: VitalReading[];
  careGoals: CareGoal[];
  conditionDetails: ConditionDetail[];
  provider?: {
    name: string;
    phone?: string;
  };
  emergencyContact?: {
    name: string;
    relation: string;
    phone: string;
  };
}

export interface DemoScenario {
  id: string;
  name: string;
  description: string;
  initialChart: Omit<PatientChartState, 'timeline' | 'conditionStatus' | 'aiInsights' | 'medications' | 'allergies' | 'labResults' | 'vitalHistory' | 'careGoals' | 'conditionDetails' | 'provider' | 'emergencyContact'> & {
    timeline: TimelineEvent[];
    // These can be optionally provided or will use defaults
    medications?: Medication[];
    allergies?: string[];
    labResults?: LabResult[];
    vitalHistory?: VitalReading[];
    careGoals?: CareGoal[];
    conditionDetails?: ConditionDetail[];
    provider?: { name: string; phone?: string };
    emergencyContact?: { name: string; relation: string; phone: string };
  };
  steps: DemoStep[];
}
