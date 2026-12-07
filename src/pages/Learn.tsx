import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Calculator, GitCompareArrows, GraduationCap, Layers, Target, Users } from 'lucide-react';
import { DialecticalMaterialismWidget } from '../components/learn/DialecticalMaterialismWidget';
import { HistoricalMaterialismWidget } from '../components/learn/HistoricalMaterialismWidget';
import { SurplusValueWidget } from '../components/learn/SurplusValueWidget';
import { ContradictionsWidget } from '../components/learn/ContradictionsWidget';
import { ClassAnalysisWidget } from '../components/learn/ClassAnalysisWidget';
import '../components/learn/Learn.css';

export type LearnWidgetId =
  | 'dialectical-materialism'
  | 'contradictions'
  | 'historical-materialism'
  | 'capital-and-surplus-value'
  | 'class-analysis';

export interface LearnWidgetItem {
  id: LearnWidgetId;
  label: string;
  description: string;
  icon: React.ReactNode;
}

export const LEARN_WIDGETS: LearnWidgetItem[] = [
  {
    id: 'dialectical-materialism',
    label: 'Dialectical Materialism',
    description: 'Interactive chart of the Three Laws of Materialist Dialectics: Unity of Opposites, Quantity into Quality, and Negation of the Negation.',
    icon: <GitCompareArrows size={16} />,
  },
  {
    id: 'contradictions',
    label: 'Types of Contradictions',
    description: 'Interactive 10-node flowchart exploring Principal, Secondary, Antagonistic, and Non-Antagonistic contradictions.',
    icon: <Target size={16} />,
  },
  {
    id: 'historical-materialism',
    label: 'Historical Materialism',
    description: 'Visual guide to how the Economic Base and Superstructure shape historical eras.',
    icon: <Layers size={16} />,
  },
  {
    id: 'capital-and-surplus-value',
    label: 'Capital and Surplus Value',
    description: 'Interactive calculator for Constant Capital, Variable Capital, Surplus Value, and Rate of Exploitation.',
    icon: <Calculator size={16} />,
  },
  {
    id: 'class-analysis',
    label: 'Class Analysis Quiz',
    description: 'Interactive quiz identifying Bourgeoisie, Petty Bourgeoisie, Proletariat, and Lumpenproletariat positions and subversions based on relation to production.',
    icon: <Users size={16} />,
  },
];

const DEFAULT_WIDGET_ID: LearnWidgetId = 'dialectical-materialism';

export const Learn: React.FC = () => {
  const { widgetSlug } = useParams<{ widgetSlug?: string }>();
  const navigate = useNavigate();

  const matched = LEARN_WIDGETS.find((item) => item.id === widgetSlug);
  const activeWidget: LearnWidgetId = matched ? matched.id : DEFAULT_WIDGET_ID;

  useEffect(() => {
    if (!matched) {
      navigate(`/learn/${DEFAULT_WIDGET_ID}`, { replace: true });
    }
  }, [matched, navigate]);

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
                  onClick={() => navigate(`/learn/${item.id}`)}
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
          {activeWidget === 'contradictions' && <ContradictionsWidget />}
          {activeWidget === 'historical-materialism' && <HistoricalMaterialismWidget />}
          {activeWidget === 'capital-and-surplus-value' && <SurplusValueWidget />}
          {activeWidget === 'class-analysis' && <ClassAnalysisWidget />}
        </div>
      </div>
    </main>
  );
};
