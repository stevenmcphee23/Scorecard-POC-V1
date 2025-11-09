import React from 'react';
import { UseCase } from '../types';

// Define quadrant types locally to decouple from the main classification system
enum Quadrant {
  QUICK_WIN = 'Quick Wins (High Impact, Low Effort)',
  STRATEGIC_BET = 'Strategic Bets (High Impact, High Effort)',
  FILL_IN = 'Fill-Ins (Low Impact, Low Effort)',
  AVOID = 'Avoid (Low Impact, High Effort)',
}

const quadrantConfig = {
  [Quadrant.QUICK_WIN]: { className: 'bg-green-100 border-green-300' },
  [Quadrant.STRATEGIC_BET]: { className: 'bg-sky-100 border-sky-300' },
  [Quadrant.FILL_IN]: { className: 'bg-yellow-100 border-yellow-300' },
  [Quadrant.AVOID]: { className: 'bg-red-100 border-red-300' },
};

interface ImpactEffortMatrixProps {
  useCases: UseCase[];
}

const ImpactEffortMatrix: React.FC<ImpactEffortMatrixProps> = ({ useCases }) => {
  const quadrants: Record<Quadrant, UseCase[]> = {
    [Quadrant.QUICK_WIN]: [],
    [Quadrant.STRATEGIC_BET]: [],
    [Quadrant.FILL_IN]: [],
    [Quadrant.AVOID]: [],
  };

  const midPoint = 5.5; // Midpoint on the 1-10 scale

  // Categorize use cases into quadrants based on their impact and effort scores
  useCases.forEach(uc => {
    if (uc.impact >= midPoint && uc.effort < midPoint) {
        quadrants[Quadrant.QUICK_WIN].push(uc);
    } else if (uc.impact >= midPoint && uc.effort >= midPoint) {
        quadrants[Quadrant.STRATEGIC_BET].push(uc);
    } else if (uc.impact < midPoint && uc.effort < midPoint) {
        quadrants[Quadrant.FILL_IN].push(uc);
    } else {
        quadrants[Quadrant.AVOID].push(uc);
    }
  });
  
  const renderUseCase = (uc: UseCase) => (
    <div key={uc.id} className="bg-white/80 p-2 rounded text-sm text-slate-700 truncate shadow-sm" title={uc.title}>{uc.title}</div>
  );

  return (
    <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[600px]">
      {Object.entries(quadrants).map(([quadrant, quadrantUseCases]) => (
        <div key={quadrant} className={`rounded-lg p-4 border ${quadrantConfig[quadrant as Quadrant].className}`}>
          <h4 className="font-bold text-lg text-slate-800 mb-2">{quadrant}</h4>
          <div className="space-y-2 overflow-y-auto max-h-[220px] p-1">
            {quadrantUseCases.map(renderUseCase)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImpactEffortMatrix;
