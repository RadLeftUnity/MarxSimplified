import React, { useState } from 'react';
import { DIALECTICAL_SCENARIOS } from '../../data/learn/dialecticalMaterialismData';

type NodeKey = 'thesis' | 'contradictions' | 'antithesis' | 'change' | 'synthesis' | null;

export const DialecticalMaterialismWidget: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(DIALECTICAL_SCENARIOS[0].id);
  const [focusedNode, setFocusedNode] = useState<NodeKey>(null);

  const scenario =
    DIALECTICAL_SCENARIOS.find((s) => s.id === selectedId) ?? DIALECTICAL_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setFocusedNode(null);
  };

  return (
    <section className="dm-widget glass-panel" aria-label="Dialectical Materialism Interactive Chart">
      {/* Compact Key Terms & How to Think Dialectically */}
      <div className="dm-guide-strip" aria-label="Core dialectical terms">
        <div className="dm-guide-step">
          <span className="dm-guide-num">1</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Thesis (The Status Quo)</strong>
            <span className="dm-guide-text">
              The existing system or ruling order you start with.
            </span>
          </div>
        </div>
        <div className="dm-guide-step">
          <span className="dm-guide-num">2</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Antithesis (The Challenger)</strong>
            <span className="dm-guide-text">
              The opposing force that grows inside the Thesis and pushes back.
            </span>
          </div>
        </div>
        <div className="dm-guide-step">
          <span className="dm-guide-num">3</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Contradiction (The Clash)</strong>
            <span className="dm-guide-text">
              The built-in tension between them that forces Change into a new Synthesis.
            </span>
          </div>
        </div>
      </div>

      {/* Historical Scenario Selector */}
      <div className="dm-scenario-bar">
        <span className="dm-scenario-label">Choose a scenario:</span>
        <div className="dm-scenario-pills" role="tablist" aria-label="Historical scenarios">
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
          <h2 className="dm-chart-title">Dialectical Materialism</h2>
          <p className="dm-chart-subtitle">
            {scenario.summary}{' '}
            <span className="dm-hover-hint">(Hover or tap any box for details)</span>
          </p>
        </div>

        {/* Row 1: Thesis <== Contradictions ==> Antithesis */}
        <div className="dm-top-row">
          {/* Thesis */}
          <button
            type="button"
            onClick={() => setFocusedNode(focusedNode === 'thesis' ? null : 'thesis')}
            className={`dm-node dm-node-thesis ${focusedNode === 'thesis' ? 'is-focused' : ''}`}
          >
            <span className="dm-node-tag">1. Thesis</span>
            <strong className="dm-node-heading">{scenario.thesis.title}</strong>
            <span className="dm-node-detail">{scenario.thesis.detail}</span>
          </button>

          {/* Center Contradictions + Double-Headed CSS Arrow */}
          <div className="dm-contradiction-hub">
            <button
              type="button"
              onClick={() =>
                setFocusedNode(focusedNode === 'contradictions' ? null : 'contradictions')
              }
              className={`dm-node dm-node-contradictions ${
                focusedNode === 'contradictions' ? 'is-focused' : ''
              }`}
            >
              <span className="dm-node-tag">3. Contradictions</span>
              <strong className="dm-node-heading">{scenario.contradictions.title}</strong>
              <span className="dm-node-detail">{scenario.contradictions.detail}</span>
            </button>

            <div className="css-arrow-double" aria-hidden="true">
              <span className="css-arrow-head-left" />
              <span className="css-arrow-shaft-h">
                <span className="css-arrow-junction" />
              </span>
              <span className="css-arrow-head-right" />
            </div>
          </div>

          {/* Antithesis */}
          <button
            type="button"
            onClick={() => setFocusedNode(focusedNode === 'antithesis' ? null : 'antithesis')}
            className={`dm-node dm-node-antithesis ${
              focusedNode === 'antithesis' ? 'is-focused' : ''
            }`}
          >
            <span className="dm-node-tag">2. Antithesis</span>
            <strong className="dm-node-heading">{scenario.antithesis.title}</strong>
            <span className="dm-node-detail">{scenario.antithesis.detail}</span>
          </button>
        </div>

        {/* Row 2: Vertical Downward CSS Arrow + Change */}
        <div className="dm-middle-row">
          <div className="dm-change-column">
            <div className="css-arrow-down" aria-hidden="true">
              <span className="css-arrow-shaft-v" />
              <span className="css-arrow-head-down" />
            </div>
            <button
              type="button"
              onClick={() => setFocusedNode(focusedNode === 'change' ? null : 'change')}
              className={`dm-node dm-node-change ${focusedNode === 'change' ? 'is-focused' : ''}`}
            >
              <span className="dm-node-tag">4. Change</span>
              <strong className="dm-node-heading">{scenario.change.title}</strong>
              <span className="dm-node-detail">{scenario.change.detail}</span>
            </button>
            <div className="css-arrow-down css-arrow-down-short" aria-hidden="true">
              <span className="css-arrow-shaft-v" />
              <span className="css-arrow-head-down" />
            </div>
          </div>
        </div>

        {/* Row 3: Synthesis + Cycle Return CSS Arrow */}
        <div className="dm-bottom-row">
          <button
            type="button"
            onClick={() => setFocusedNode(focusedNode === 'synthesis' ? null : 'synthesis')}
            className={`dm-node dm-node-synthesis ${
              focusedNode === 'synthesis' ? 'is-focused' : ''
            }`}
          >
            <span className="dm-node-tag">5. Synthesis</span>
            <strong className="dm-node-heading">{scenario.synthesis.title}</strong>
            <span className="dm-node-detail">{scenario.synthesis.detail}</span>
          </button>

          {/* CSS Loop Arrow showing the cycle continues */}
          <div className="dm-cycle-note" aria-label="Synthesis becomes the next Thesis">
            <span className="css-arrow-loop" aria-hidden="true">
              <span className="css-arrow-loop-shaft" />
              <span className="css-arrow-loop-head" />
            </span>
            <span className="dm-cycle-text">
              History keeps moving: each <strong>Synthesis</strong> becomes the next{' '}
              <strong>Thesis</strong>.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
