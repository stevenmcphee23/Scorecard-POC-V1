
import React, { useState, useCallback } from 'react';
import { Weights, Thresholds, UseCase, CriterionKey, Role, User } from './types';
import ScorecardForm from './components/ScorecardForm';
import ConfigurationPanel from './components/ConfigurationPanel';
import PortfolioView from './components/PortfolioView';
import ImpactEffortMatrix from './components/ImpactEffortMatrix';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [weights, setWeights] = useState<Weights>({
    [CriterionKey.BUSINESS_VALUE]: 25,
    [CriterionKey.STRATEGIC_ALIGNMENT]: 10,
    [CriterionKey.TECHNICAL_FEASIBILITY]: 20,
    [CriterionKey.IMPLEMENTATION_EFFORT]: 20,
    [CriterionKey.CHANGE_IMPACT]: 5,
    [CriterionKey.SECURITY_RISK]: 20,
  });

  const [thresholds, setThresholds] = useState<Thresholds>({
    immediatePrioritization: 8,
    strongCandidate: 5,
  });

  const [portfolio, setPortfolio] = useState<UseCase[]>([]);

  // Mock current user
  const [currentUser] = useState<User>({
    id: 'user-1',
    name: 'Alex Doe',
    role: Role.ADMINISTRATOR,
  });
  
  const [activeView, setActiveView] = useState<'scorer' | 'matrix'>('scorer');

  const handleWeightsChange = useCallback((key: CriterionKey, value: number) => {
    setWeights(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleThresholdsChange = useCallback((key: keyof Thresholds, value: number) => {
    setThresholds(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleSaveUseCase = useCallback((useCase: UseCase) => {
    setPortfolio(prev => [...prev, useCase].sort((a,b) => b.normalizedScore - a.normalizedScore));
  }, []);

  const handleDeleteUseCase = useCallback((id: string) => {
    setPortfolio(prev => prev.filter(uc => uc.id !== id));
  }, []);

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-primary">AI Use Case Prioritization</h1>
          <p className="text-lg text-slate-600">A data-driven framework to evaluate and rank potential AI initiatives.</p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
             <div className="bg-white border border-slate-200 rounded-lg p-1.5 flex space-x-2 shadow-sm">
                <button 
                    onClick={() => setActiveView('scorer')}
                    className={`w-full py-2 rounded-md font-semibold transition-colors ${activeView === 'scorer' ? 'bg-primary text-white shadow' : 'hover:bg-slate-100 text-slate-700'}`}>
                    Scorer & Portfolio
                </button>
                <button 
                    onClick={() => setActiveView('matrix')}
                    className={`w-full py-2 rounded-md font-semibold transition-colors ${activeView === 'matrix' ? 'bg-primary text-white shadow' : 'hover:bg-slate-100 text-slate-700'}`}>
                    Impact/Effort Matrix
                </button>
             </div>
             
            {activeView === 'scorer' && (
                <>
                    <AIAssistant />
                    <ScorecardForm
                        weights={weights}
                        thresholds={thresholds}
                        onSave={handleSaveUseCase}
                        portfolio={portfolio}
                        currentUser={currentUser}
                    />
                    <PortfolioView portfolio={portfolio} onDelete={handleDeleteUseCase} />
                </>
            )}

            {activeView === 'matrix' && (
                <ImpactEffortMatrix useCases={portfolio} />
            )}

          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-8">
                <ConfigurationPanel
                    weights={weights}
                    thresholds={thresholds}
                    onWeightsChange={handleWeightsChange}
                    onThresholdsChange={handleThresholdsChange}
                />
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
};

export default App;