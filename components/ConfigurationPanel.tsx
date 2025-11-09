import React from 'react';
import { Weights, Thresholds, CriterionKey } from '../types';
import { CRITERIA } from '../constants';
import Card from './common/Card';

interface ConfigurationPanelProps {
  weights: Weights;
  thresholds: Thresholds;
  onWeightsChange: (key: CriterionKey, value: number) => void;
  onThresholdsChange: (key: keyof Thresholds, value: number) => void;
}

const ConfigurationPanel: React.FC<ConfigurationPanelProps> = ({ weights, thresholds, onWeightsChange, onThresholdsChange }) => {
  const totalWeight = Object.values(weights).reduce((sum: number, weight: number) => sum + Math.abs(weight), 0);
  const isTotalWeightValid = totalWeight === 100;

  return (
    <Card>
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Configuration</h3>
        
        <div className="space-y-2 pt-2">
            <h4 className="text-md font-semibold text-slate-800 mb-2">Criteria Weights</h4>
            <p className="text-xs text-slate-500 mb-4">
                Use negative values for criteria that are costs or risks (e.g., Effort, Risk).
                The sum of absolute values should be 100%.
            </p>
            {Object.entries(CRITERIA).map(([key, { name }]) => (
              <div key={key} className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700">{name}</label>
                <div className="flex items-center space-x-2">
                    <input
                        type="number"
                        value={weights[key as CriterionKey]}
                        onChange={(e) => onWeightsChange(key as CriterionKey, parseInt(e.target.value, 10) || 0)}
                        className="w-20 bg-white border border-slate-300 rounded-md py-1 px-2 text-slate-900 text-right"
                    />
                    <span className="text-sm text-slate-500 w-4">%</span>
                </div>
              </div>
            ))}
        </div>

        <hr className="my-4 border-slate-200" />
        
        <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-slate-800">Total</label>
            <div className="flex items-center space-x-2">
                <p className={`w-20 font-bold text-right pr-1 ${!isTotalWeightValid ? 'text-red-600' : 'text-green-600'}`}>
                    {totalWeight}
                </p>
                <span className={`text-sm font-bold w-4 ${!isTotalWeightValid ? 'text-red-600' : 'text-green-600'}`}>%</span>
            </div>
        </div>
        
        <div className="pt-4">
            <h4 className="text-md font-semibold text-slate-800 mt-6 mb-2">Classification Thresholds</h4>
            <p className="text-xs text-slate-500 mb-4">Set the minimum weighted score for each classification.</p>
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">Immediate Prioritization ≥</label>
                    <input
                        type="number"
                        step="10"
                        value={thresholds.immediatePrioritization}
                        onChange={(e) => onThresholdsChange('immediatePrioritization', parseInt(e.target.value, 10) || 0)}
                        className="w-20 bg-white border border-slate-300 rounded-md py-1 px-2 text-slate-900 text-right"
                    />
                </div>
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">Strong Candidate ≥</label>
                    <input
                        type="number"
                        step="10"
                        value={thresholds.strongCandidate}
                        onChange={(e) => onThresholdsChange('strongCandidate', parseInt(e.target.value, 10) || 0)}
                        className="w-20 bg-white border border-slate-300 rounded-md py-1 px-2 text-slate-900 text-right"
                    />
                </div>
                <p className="text-xs text-slate-500 pt-1">
                    Scores below {thresholds.strongCandidate} will be marked as 'Revisit with Scoping'.
                </p>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default ConfigurationPanel;