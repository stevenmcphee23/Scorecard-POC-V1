
import React from 'react';
import { Classification, UseCase } from '../types';
import Card from './common/Card';
import Badge from './common/Badge';

interface ResultsDisplayProps {
  normalizedScore: number;
  classification: Classification;
  title: string;
  portfolio: UseCase[];
}

const classificationColors: Record<Classification, string> = {
  [Classification.IMMEDIATE_PRIORITIZATION]: 'bg-green-100 text-green-800',
  [Classification.STRONG_CANDIDATE]: 'bg-sky-100 text-sky-800',
  [Classification.REVISIT_WITH_SCOPING]: 'bg-yellow-100 text-yellow-800',
};

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ normalizedScore, classification, title, portfolio }) => {
  const rank = [...portfolio, { normalizedScore } as UseCase]
    .sort((a, b) => b.normalizedScore - a.normalizedScore)
    .findIndex(item => item.normalizedScore === normalizedScore) + 1;
  
  const total = portfolio.length + (title.trim() ? 1 : 0);

  return (
    <Card>
      <h3 className="text-xl font-bold text-slate-900 mb-4">Results for "{title || 'New Use Case'}"</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-slate-100 p-4 rounded-lg">
          <p className="text-sm text-slate-500">Classification</p>
          <Badge className={`mt-2 text-base ${classificationColors[classification]}`}>{classification}</Badge>
        </div>
        <div className="bg-slate-100 p-4 rounded-lg">
          <p className="text-sm text-slate-500">Score (0-10)</p>
          <p className="text-2xl font-bold text-primary">{normalizedScore.toFixed(1)}</p>
        </div>
        <div className="bg-slate-100 p-4 rounded-lg">
          <p className="text-sm text-slate-500">Portfolio Rank</p>
          <p className="text-2xl font-bold text-primary">{total > 0 ? `${rank} of ${total}` : '-'}</p>
        </div>
      </div>
    </Card>
  );
};

export default ResultsDisplay;