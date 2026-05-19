export interface BehavioralSignal {
  _id: string;
  text: string;
  order: number;
}

export interface ImpactOfWork {
  _id: string;
  text: string;
  order: number;
}

export interface HabitRequirements {
  trust: number;
  clarity: number;
  resilience: number;
  fundamentals: number;
}

export interface CurrentStage {
  name: string;
  description: string;
  whatThisMeans: string;
  behavioralSignals: BehavioralSignal[];
  impactOfWork: ImpactOfWork[];
  color: string;
  composition: number;
  habitRequirements: HabitRequirements;
}

export interface HabitScores {
  trust: number;
  clarity: number;
  resilience: number;
  fundamentals: number;
}

export interface Habit {
  _id: string;
  number: number;
  title: string;
  description: string;
  order: number;
}

export interface LowestHabit {
  name: string;
  score: number;
  reason: string;
}

export interface RecommendedPackage {
  name: string;
  title: string;
  tagline: string;
  description: string;
  habits: Habit[];
  habitDesignGuidance: string;
  toolkitFileName: string;
  toolkitFileUrl: string;
  focusAreas: string[];
  suggestedInterventions: string[];
  timelineWeeks: number;
  color: string;
  lowestHabit: LowestHabit;
}

export interface SectionScore {
  sectionId: string;
  sectionCode: string;
  sectionTitle: string;
  averageScore: number;
  totalPossibleScore: number;
  sectionPercentage: number;
  weightedScore: number;
}

export interface LowestPerformingSection {
  sectionCode: string;
  sectionTitle: string;
  averageScore: number;
  percentage: number;
}

/**
 * Root Interface for the Assessment Result
 */
export interface AssessmentResultResponse {
  compositeScore: number;
  submissionDate: string; // ISO Date String
  teamName: string;
  teamSize: number;
  assessmentTitle: string;
  currentStage: CurrentStage;
  habitScores: HabitScores;
  recommendedPackage: RecommendedPackage;
  sectionScores: SectionScore[];
  lowestPerformingSection: LowestPerformingSection;
  respondentCount: number;
  resultPdfUrl:string;
}