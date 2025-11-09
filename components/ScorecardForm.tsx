
import React, { useState, useMemo, useCallback } from 'react';
import { UseCaseInput, Scores, Weights, Thresholds, Classification, CriterionKey, UseCase, User } from '../types';
import { CRITERIA, DEFAULT_SCORES } from '../constants';
import { calculateScores } from '../utils/calculations';
import Card from './common/Card';
import Input from './common/Input';
import Slider from './common/Slider';
import Button from './common/Button';
import ResultsDisplay from './ResultsDisplay';

interface ScorecardFormProps {
  weights: Weights;
  thresholds: Thresholds;
  onSave: (useCase: UseCase) => void;
  portfolio: UseCase[];
  currentUser: User;
}

const initialInput: Omit<UseCaseInput, 'author'> = {
    title: '',
    owner: '',
    scores: DEFAULT_SCORES,
};

const ScorecardForm: React.FC<ScorecardFormProps> = ({ weights, thresholds, onSave, portfolio, currentUser }) => {
  const [input, setInput] = useState<Omit<UseCaseInput, 'author'>>(initialInput);

  const derivedValues = useMemo(() => {
    return calculateScores(input.scores, weights, thresholds);
  }, [input.scores, weights, thresholds]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInput(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleScoreChange = useCallback((key: CriterionKey, value: number) => {
    setInput(prev => ({
      ...prev,
      scores: { ...prev.scores, [key]: value },
    }));
  }, []);

  const handleReset = useCallback(() => {
    setInput(initialInput);
  }, []);

  const handleSave = useCallback(() => {
    if(!input.title.trim() || !input.owner.trim()) {
        alert("Title and Owner are required.");
        return;
    }
    
    const newUseCase: UseCase = {
      id: new Date().toISOString(),
      ...input,
      author: currentUser.name,
      ...derivedValues,
      createdAt: new Date().toISOString(),
    };
    onSave(newUseCase);
    handleReset();
  }, [input, derivedValues, onSave, handleReset, currentUser]);

  return (
    <div className="space-y-6">
      <Card>
        <h3 className="text-xl font-bold text-slate-900 mb-4">Score New Use Case</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Input label="Title" name="title" value={input.title} onChange={handleInputChange} placeholder="e.g., Customer Churn Prediction" />
          <Input label="Owner / Team" name="owner" value={input.owner} onChange={handleInputChange} placeholder="e.g., Marketing Analytics" />
        </div>
        <div className="space-y-4">
          {Object.entries(CRITERIA).map(([key, { name }]) => (
            <Slider
              key={key}
              label={name}
              value={input.scores[key as CriterionKey]}
              onChange={(e) => handleScoreChange(key as CriterionKey, parseInt(e.target.value, 10))}
            />
          ))}
        </div>
        <div className="flex items-center justify-end space-x-4 mt-6">
          <Button variant="secondary" onClick={handleReset}>Reset</Button>
          <Button variant="primary" onClick={handleSave}>Save to Portfolio</Button>
        </div>
      </Card>
      
      <ResultsDisplay 
        normalizedScore={derivedValues.normalizedScore}
        classification={derivedValues.classification}
        title={input.title}
        portfolio={portfolio}
      />
    </div>
  );
};

export default ScorecardForm;