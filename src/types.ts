export type SpecialtyType =
  | "General Surgery"
  | "Trauma & Acute Care"
  | "Vascular Surgery"
  | "Pediatric Surgery"
  | "Surgical Oncology"
  | "Cardiothoracic Surgery"
  | "Neurosurgery"
  | "Orthopedic Surgery"
  | "Plastic & Reconstructive";

export interface SurgicalTopic {
  id: string;
  title: string;
  specialty: SpecialtyType;
  category: string;
  shortDesc: string;
  difficulty: "Student" | "Intern" | "Senior Resident";
  estimatedReadTime: string;
  anatomicalLandmarks: string[];
  indications: string[];
  contraindications: string[];
  operativeSteps: {
    stepNumber: number;
    title: string;
    description: string;
    keyLandmark: string;
    pitfallOrWarning?: string;
  }[];
  complications: {
    name: string;
    prevention: string;
  }[];
  highYieldPearls: string[];
  icdCode?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  suggestedFollowUps?: string[];
}

export interface QuizQuestion {
  id: number;
  vignette: string;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  takeawayPearl: string;
}

export interface QuizData {
  quizTitle: string;
  specialty: string;
  questions: QuizQuestion[];
}

export interface Flashcard {
  id: number;
  category: string;
  front: string;
  back: string;
  keyPearl: string;
  difficulty: "Basic" | "Intermediate" | "Advanced";
}

export interface ClinicalCaseScenario {
  id: string;
  title: string;
  specialty: SpecialtyType;
  patientAgeGender: string;
  chiefComplaint: string;
  vitals: {
    bp: string;
    hr: string;
    rr: string;
    temp: string;
    o2sat: string;
  };
  initialPrompt: string;
  keyTakeaway: string;
}
