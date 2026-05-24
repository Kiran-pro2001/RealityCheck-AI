export interface AssessmentAnswers {
  // Personal Info
  name: string;
  age: number;
  city: string;
  education: string;
  degree: string;
  currentStatus: string; // e.g., "Student", "Unemployed", "Working", "Preparing for Exams"

  // Skills (1-10 rating)
  skills: {
    coding: number;
    communication: number;
    sales: number;
    design: number;
    writing: number;
    leadership: number;
  };

  // Interests (Boolean values)
  interests: {
    ai: boolean;
    startups: boolean;
    governmentJobs: boolean;
    research: boolean;
    freelancing: boolean;
    contentCreation: boolean;
    productManagement?: boolean;
    traditionalCorporate?: boolean;
  };

  // Financial Reality
  financial: {
    familyPressure: number; // 1-10
    urgencyToEarn: number; // 1-10
    riskTolerance: number; // 1-10
  };

  // Personality & Psychology
  personality: {
    introversionExtroversion: number; // 1-10 (1 = Extreme Introvert, 10 = Extreme Extrovert)
    discipline: number; // 1-10
    consistency: number; // 1-10
    focusLevel: number; // 1-10
  };

  // Goals (1-10 importance or primary focus)
  goals: {
    money: number;
    freedom: number;
    stability: number;
    prestige: number;
    impact: number;
  };

  // Open-ended self reflection context
  selfReflection: string;
}

export interface CareerPath {
  title: string;
  matchScore: number; // percentage
  suitabilityReason: string;
  prerequisites: string[];
}

export interface PathRejection {
  path: string;
  reason: string;
}

export interface Strength {
  name: string;
  evidence: string;
}

export interface Weakness {
  name: string;
  impact: string;
}

export interface RoadmapMilestone {
  month: string;
  focus: string;
  tasks: string[];
  checkpoint: string;
}

export interface RealityScores {
  focusClarity: number; // 1-10
  executionAbility: number; // 1-10
  riskHandling: number; // 1-10
  overallRealityScore: number; // 1-100
}

export interface RealityCheckReport {
  bestFitPaths: CareerPath[];
  pathRejections: PathRejection[];
  strengths: Strength[];
  weaknesses: Weakness[];
  warningSignals: string[];
  sixMonthRoadmap: RoadmapMilestone[];
  realityScores: RealityScores;
  customSummaryBrief: string;
}

export interface SavedReport {
  id: string;
  timestamp: string;
  answers: AssessmentAnswers;
  report: RealityCheckReport;
}
