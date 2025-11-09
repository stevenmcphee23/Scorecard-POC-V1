
import { Scores, Weights, Thresholds, Classification, CriterionKey } from '../types';

export function calculateScores(scores: Scores, weights: Weights, thresholds: Thresholds) {
  const weightedScore = Object.entries(scores).reduce((total, [key, score]) => {
    return total + score * (weights[key as CriterionKey] || 0);
  }, 0);

  let minPossibleScore = 0;
  let maxPossibleScore = 0;

  for (const key in weights) {
    const weight = weights[key as CriterionKey];
    if (weight > 0) {
      minPossibleScore += 1 * weight;
      maxPossibleScore += 10 * weight;
    } else {
      minPossibleScore += 10 * weight;
      maxPossibleScore += 1 * weight;
    }
  }

  let normalizedScore = 0;
  const range = maxPossibleScore - minPossibleScore;
  if (range !== 0) {
    normalizedScore = ((weightedScore - minPossibleScore) / range) * 10;
  }
  
  normalizedScore = Math.max(0, Math.min(10, normalizedScore));

  const impact = (scores[CriterionKey.BUSINESS_VALUE] + scores[CriterionKey.STRATEGIC_ALIGNMENT]) / 2;
  const effort = scores[CriterionKey.IMPLEMENTATION_EFFORT];

  let classification: Classification;
  if (normalizedScore >= thresholds.immediatePrioritization) {
    classification = Classification.IMMEDIATE_PRIORITIZATION;
  } else if (normalizedScore >= thresholds.strongCandidate) {
    classification = Classification.STRONG_CANDIDATE;
  } else {
    classification = Classification.REVISIT_WITH_SCOPING;
  }

  return {
    weightedScore,
    normalizedScore,
    impact,
    effort,
    classification,
  };
}