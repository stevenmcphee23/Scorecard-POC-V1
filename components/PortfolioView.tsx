
import React, { useMemo, useState } from 'react';
import { UseCase, Classification } from '../types';
import Card from './common/Card';
import Badge from './common/Badge';

interface PortfolioViewProps {
  portfolio: UseCase[];
  onDelete: (id: string) => void;
}

const classificationColors: Record<Classification, string> = {
  [Classification.IMMEDIATE_PRIORITIZATION]: 'bg-green-100 text-green-800',
  [Classification.STRONG_CANDIDATE]: 'bg-sky-100 text-sky-800',
  [Classification.REVISIT_WITH_SCOPING]: 'bg-yellow-100 text-yellow-800',
};

type SortableKeys = 'title' | 'classification' | 'normalizedScore' | 'impact' | 'effort';

const PortfolioView: React.FC<PortfolioViewProps> = ({ portfolio, onDelete }) => {
  const [sortConfig, setSortConfig] = useState<{ key: SortableKeys | null; direction: 'ascending' | 'descending' }>({ key: 'normalizedScore', direction: 'descending' });

  const sortedPortfolio = useMemo(() => {
    let sortableItems = [...portfolio];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key as keyof UseCase] < b[sortConfig.key as keyof UseCase]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key as keyof UseCase] > b[sortConfig.key as keyof UseCase]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [portfolio, sortConfig]);
  
  const requestSort = (key: SortableKeys) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  const getSortIndicator = (key: SortableKeys) => {
    if (sortConfig.key !== key) return ' ⬍';
    return sortConfig.direction === 'ascending' ? ' ▲' : ' ▼';
  };

  return (
    <Card>
      <h3 className="text-xl font-bold text-slate-900 mb-4">Use Case Portfolio ({portfolio.length})</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-slate-900 cursor-pointer" onClick={() => requestSort('title')}>
                Title{getSortIndicator('title')}
              </th>
              <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-slate-900 cursor-pointer" onClick={() => requestSort('classification')}>
                Classification{getSortIndicator('classification')}
              </th>
              <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-slate-900 cursor-pointer" onClick={() => requestSort('normalizedScore')}>
                Score (0-10){getSortIndicator('normalizedScore')}
              </th>
              <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-slate-900 cursor-pointer" onClick={() => requestSort('impact')}>
                Impact{getSortIndicator('impact')}
              </th>
              <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-slate-900 cursor-pointer" onClick={() => requestSort('effort')}>
                Effort{getSortIndicator('effort')}
              </th>
              <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-slate-900">
                Owner
              </th>
              <th scope="col" className="relative py-3.5 px-3">
                <span className="sr-only">Delete</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {sortedPortfolio.map((useCase) => (
              <tr key={useCase.id} className="hover:bg-slate-50">
                <td className="whitespace-nowrap py-4 px-3 text-sm font-medium text-slate-900">{useCase.title}</td>
                <td className="whitespace-nowrap py-4 px-3 text-sm text-slate-500">
                  <Badge className={classificationColors[useCase.classification]}>{useCase.classification}</Badge>
                </td>
                <td className="whitespace-nowrap py-4 px-3 text-sm font-bold text-primary">{useCase.normalizedScore.toFixed(1)}</td>
                <td className="whitespace-nowrap py-4 px-3 text-sm text-green-600 font-semibold">{useCase.impact.toFixed(1)}</td>
                <td className="whitespace-nowrap py-4 px-3 text-sm text-red-600 font-semibold">{useCase.effort.toFixed(1)}</td>
                <td className="whitespace-nowrap py-4 px-3 text-sm text-slate-500">{useCase.owner}</td>
                <td className="whitespace-nowrap py-4 px-3 text-sm text-right">
                  <button onClick={() => onDelete(useCase.id)} className="text-red-600 hover:text-red-800 font-medium">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {portfolio.length === 0 && (
          <p className="text-center py-8 text-slate-500">No use cases saved yet. Add one from the "Scorer & Portfolio" tab.</p>
        )}
      </div>
    </Card>
  );
};

export default PortfolioView;