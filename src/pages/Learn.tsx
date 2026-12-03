import React, { useState } from 'react';
import { Calculator, GitCompareArrows, GraduationCap, Layers } from 'lucide-react';
import { DialecticalMaterialismWidget } from '../components/learn/DialecticalMaterialismWidget';
import { HistoricalMaterialismWidget } from '../components/learn/HistoricalMaterialismWidget';
import { SurplusValueWidget } from '../components/learn/SurplusValueWidget';
import '../components/learn/Learn.css';

type LearnWidgetId =
  | 'dialectical-materialism'
  | 'historical-materialism'
  | 'surplus-value';

interface LearnWidgetItem {
  id: LearnWidgetId;
  label: string;
  icon: React.ReactNode;
}

const LEARN_WIDGETS: LearnWidgetItem[] = [
  {
    id: 'dialectical-materialism',
    label: 'Dialectical Materialism',
    icon: <GitCompareArrows size={16} />,
  },
  {
    id: 'historical-materialism',
    label: 'Historical Materialism',
    icon: <Layers size={16} />,
  },
  {
    id: 'surplus-value',
    label: 'Capital and Surplus Value',
    icon: <Calculator size={16} />,
  },
];

export const Learn: React.FC = () => {
  const [activeWidget, setActiveWidget] = useState<LearnWidgetId>('dialectical-materialism');

  return (
    <main className="learn-page-container">
      <div className="learn-layout">
        <aside className="learn-sidebar glass-panel" aria-label="Learn modules">
          <div className="learn-sidebar-header">
            <GraduationCap size={16} className="text-gold" />
            <span>Learn</span>
          </div>

          <nav className="learn-sidebar-nav" role="tablist" aria-label="Learning widgets">
            {LEARN_WIDGETS.map((item) => {
              const isActive = activeWidget === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveWidget(item.id)}
                  className={`learn-sidebar-btn ${isActive ? 'active' : ''}`}
                >
                  <span className="learn-sidebar-btn-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="learn-content">
          {activeWidget === 'dialectical-materialism' && <DialecticalMaterialismWidget />}
          {activeWidget === 'historical-materialism' && <HistoricalMaterialismWidget />}
          {activeWidget === 'surplus-value' && <SurplusValueWidget />}
        </div>
      </div>
    </main>
  );
};
