export interface ProposedSolution {
  title: string;
  description: string;
  timeToDeployWeeks: number;
  impactLevel: "High" | "Medium" | "Low";
}

export interface ImplementationMilestone {
  phase: string;
  title: string;
  actions: string[];
}

export interface RevenueAdvisorResult {
  estimatedRevenueBoost: number;
  estimatedMonthlySavingsUSD: number;
  estimatedWeeklyHoursSaved: number;
  proposedSolutions: ProposedSolution[];
  implementationMilestones: ImplementationMilestone[];
  aiArchitectureBrief: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: string;
  revenueIncreasePct: number;
  hoursSavedWeekly: number;
  headline: string;
  quote: string;
  challenge: string;
  solution: string;
  metrics: string[];
}
