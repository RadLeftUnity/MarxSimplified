import React, { useState } from 'react';
import { DIALECTICAL_SCENARIOS } from '../../data/learn/dialecticalMaterialismData';

export const DialecticalMaterialismWidget: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(DIALECTICAL_SCENARIOS[0].id);
  const [quantityStep, setQuantityStep] = useState<number>(0);

  const scenario =
    DIALECTICAL_SCENARIOS.find((s) => s.id === selectedId) ?? DIALECTICAL_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setQuantityStep(0);
  };

  const stepLabels = ['1. Accumulation', '2. Crisis Sharpens', '3. Qualitative Leap'];
  const progressPercent = quantityStep === 0 ? 33 : quantityStep === 1 ? 67 : 100;

  return (
    <section className="dm-widget glass-panel" aria-label="Dialectical Materialism Interactive Chart">
      {/* Authentic Marxist-Leninist Guide Strip: Three Laws of Materialist Dialectics */}
      <div className="dm-guide-strip" aria-label="Three laws of materialist dialectics">
        <div className="dm-guide-step">
          <span className="dm-guide-num">1</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Unity and Struggle of Opposites</strong>
            <span className="dm-guide-text">
              Every material system contains interdependent yet opposing forces whose internal clash drives motion.
            </span>
          </div>
        </div>
        <div className="dm-guide-step">
          <span className="dm-guide-num">2</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Quantity into Quality</strong>
            <span className="dm-guide-text">
              Gradual quantitative buildup reaches a tipping point and triggers a sudden qualitative leap.
            </span>
          </div>
        </div>
        <div className="dm-guide-step">
          <span className="dm-guide-num">3</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Negation of the Negation</strong>
            <span className="dm-guide-text">
              Development moves in a spiral: a new stage overcomes old relations while preserving material gains.
            </span>
          </div>
        </div>
      </div>

      {/* Scenario Selector */}
      <div className="dm-scenario-bar">
        <span className="dm-scenario-label">Choose a scenario:</span>
        <div className="dm-scenario-pills" role="tablist" aria-label="Dialectical scenarios">
          {DIALECTICAL_SCENARIOS.map((item) => {
            const isActive = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectScenario(item.id)}
                className={`dm-scenario-pill ${isActive ? 'active' : ''}`}
              >
                <span className="dm-scenario-pill-title">{item.label}</span>
                <span className="dm-scenario-pill-era">{item.era}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Chart Box */}
      <div className="dm-chart-frame">
        <div className="dm-chart-header">
          <h2 className="dm-chart-title">Materialist Dialectics</h2>
          <p className="dm-chart-subtitle">
            {scenario.summary}{' '}
            <span className="dm-hover-hint">(Hover or focus any box for details)</span>
          </p>
        </div>

        {/* Foundation: Material Basis */}
        <div className="dm-basis-row">
          <button type="button" className="dm-node dm-node-basis">
            <span className="dm-node-tag">Material Basis (Matter is Primary)</span>
            <strong className="dm-node-heading">{scenario.materialBasis.title}</strong>
            <span className="dm-node-detail">{scenario.materialBasis.detail}</span>
          </button>
        </div>

        {/* Law 1: Dominant Pole <== Internal Contradiction ==> Opposing Pole */}
        <div className="dm-top-row">
          <button type="button" className="dm-node dm-node-thesis">
            <span className="dm-node-tag">Pole A: Dominant</span>
            <strong className="dm-node-heading">{scenario.dominantPole.title}</strong>
            <span className="dm-node-detail">{scenario.dominantPole.detail}</span>
          </button>

          <div className="dm-contradiction-hub">
            <button type="button" className="dm-node dm-node-contradictions">
              <span className="dm-node-tag">Law 1: Internal Contradiction</span>
              <strong className="dm-node-heading">{scenario.internalContradiction.title}</strong>
              <span className="dm-node-detail">{scenario.internalContradiction.detail}</span>
            </button>

            <div className="css-arrow-double" aria-hidden="true">
              <span className="css-arrow-head-left" />
              <span className="css-arrow-shaft-h">
                <span className="css-arrow-junction" />
              </span>
              <span className="css-arrow-head-right" />
            </div>
          </div>

          <button type="button" className="dm-node dm-node-antithesis">
            <span className="dm-node-tag">Pole B: Opposing</span>
            <strong className="dm-node-heading">{scenario.opposingPole.title}</strong>
            <span className="dm-node-detail">{scenario.opposingPole.detail}</span>
          </button>
        </div>

        {/* Law 2: Interactive Quantity-to-Quality Nodal Leap */}
        <div className="dm-middle-row">
          <div className="dm-change-column dm-quantity-column">
            <div className="css-arrow-down" aria-hidden="true">
              <span className="css-arrow-shaft-v" />
              <span className="css-arrow-head-down" />
            </div>

            <div className={`dm-quantity-box ${quantityStep === 2 ? 'is-leap' : ''}`}>
              <button type="button" className="dm-node dm-node-change">
                <span className="dm-node-tag">Law 2: Quantity into Quality</span>
                <strong className="dm-node-heading">{scenario.quantityToQuality.title}</strong>
                <span className="dm-node-detail">{scenario.quantityToQuality.detail}</span>
              </button>

              <div className="dm-quantity-meter">
                <div className="dm-quantity-steps" role="group" aria-label="Quantitative pressure stages">
                  {stepLabels.map((lbl, idx) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setQuantityStep(idx)}
                      className={`dm-qty-step-btn ${quantityStep === idx ? 'active' : ''} ${idx === 2 ? 'is-nodal' : ''}`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
                <div className="dm-qty-bar-track" aria-hidden="true">
                  <div
                    className={`dm-qty-bar-fill ${quantityStep === 2 ? 'is-leap' : ''}`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="dm-qty-step-desc">
                  {scenario.quantityToQuality.quantitativeSteps[quantityStep]}
                </p>
              </div>
            </div>

            <div className="css-arrow-down css-arrow-down-short" aria-hidden="true">
              <span className="css-arrow-shaft-v" />
              <span className="css-arrow-head-down" />
            </div>
          </div>
        </div>

        {/* Law 3: Negation of the Negation (Spiral Advance) */}
        <div className="dm-bottom-row">
          <div className="dm-spiral-card">
            <button type="button" className="dm-node dm-node-synthesis">
              <span className="dm-node-tag">Law 3: Negation of the Negation</span>
              <strong className="dm-node-heading">{scenario.negationOfNegation.title}</strong>
              <span className="dm-node-detail">{scenario.negationOfNegation.detail}</span>
            </button>

            <div className="dm-sublation-grid">
              <div className="dm-sublation-item is-negated">
                <span className="dm-sublation-label">Negated (Overcome)</span>
                <p className="dm-sublation-text">{scenario.negationOfNegation.negated}</p>
              </div>
              <div className="dm-sublation-item is-preserved">
                <span className="dm-sublation-label">Preserved and Elevated</span>
                <p className="dm-sublation-text">{scenario.negationOfNegation.preserved}</p>
              </div>
            </div>
          </div>

          <div className="dm-cycle-note" aria-label="Spiral development continues">
            <span className="css-arrow-loop" aria-hidden="true">
              <span className="css-arrow-loop-shaft" />
              <span className="css-arrow-loop-head" />
            </span>
            <span className="dm-cycle-text">
              Spiral development (not a closed circle): the new stage resolves the old clash and opens <strong>new contradictions</strong> on a higher plane.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
