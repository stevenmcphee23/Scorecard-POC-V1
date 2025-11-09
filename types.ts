
export enum CriterionKey {
  BUSINESS_VALUE = 'businessValue',
  STRATEGIC_ALIGNMENT = 'strategicAlignment',
  TECHNICAL_FEASIBILITY = 'technicalFeasibility',
  IMPLEMENTATION_EFFORT = 'implementationEffort',
  CHANGE_IMPACT = 'changeImpact',
  SECURITY_RISK = 'securityRisk',
}

export type Scores = Record<CriterionKey, number>;

export type Weights = Record<CriterionKey, number>;

export interface Thresholds {
  immediatePrioritization: number;
  strongCandidate: number;
}

export enum Classification {
  IMMEDIATE_PRIORITIZATION = 'Immediate Prioritization',
  STRONG_CANDIDATE = 'Strong Candidate',
  REVISIT_WITH_SCOPING = 'Revisit with Scoping',
}

export interface UseCaseInput {
  title: string;
  owner: string;
  scores: Scores;
  author: string;
}

export interface UseCase extends UseCaseInput {
  id: string;
  weightedScore: number;
  normalizedScore: number;
  impact: number;
  effort: number;
  classification: Classification;
  createdAt: string;
}

export enum Role {
  ADMINISTRATOR = 'Administrator',
  EDITOR = 'Editor',
  VIEWER = 'Viewer',
}

export interface User {
  id: string;
  name: string;
  role: Role;
}