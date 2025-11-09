
import { CriterionKey, Scores } from './types';

export const CRITERIA: Record<CriterionKey, { name: string; description: string }> = {
  [CriterionKey.BUSINESS_VALUE]: {
    name: 'Business Value',
    description: 'Potential revenue, cost savings, or strategic advantage.',
  },
  [CriterionKey.STRATEGIC_ALIGNMENT]: {
    name: 'Strategic Alignment',
    description: 'How well the use case aligns with company goals and priorities.',
  },
  [CriterionKey.TECHNICAL_FEASIBILITY]: {
    name: 'Technical Feasibility',
    description: 'Availability of data, technology, and expertise.',
  },
  [CriterionKey.IMPLEMENTATION_EFFORT]: {
    name: 'Implementation Effort',
    description: 'Time, resources, and complexity to implement.',
  },
  [CriterionKey.CHANGE_IMPACT]: {
    name: 'Change Impact',
    description: 'The scale of organizational change required for adoption.',
  },
  [CriterionKey.SECURITY_RISK]: {
    name: 'Security Risk',
    description: 'Potential for data breaches, privacy issues, or system vulnerabilities.',
  },
};

export const DEFAULT_SCORES: Scores = {
  [CriterionKey.BUSINESS_VALUE]: 5,
  [CriterionKey.STRATEGIC_ALIGNMENT]: 5,
  [CriterionKey.TECHNICAL_FEASIBILITY]: 5,
  [CriterionKey.IMPLEMENTATION_EFFORT]: 5,
  [CriterionKey.CHANGE_IMPACT]: 5,
  [CriterionKey.SECURITY_RISK]: 5,
};