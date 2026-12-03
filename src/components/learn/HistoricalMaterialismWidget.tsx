import React, { useState } from 'react';
import { HISTORICAL_ERAS } from '../../data/learn/historicalMaterialismData';

type HmNodeKey =
  | 'superstructure'
  | 'forces'
  | 'relations'
  | 'baseShapes'
  | 'superstructureProtects'
  | null;

export const HistoricalMaterialismWidget: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(HISTORICAL_ERAS[3].id);
  const [focusedNode, setFocusedNode] = useState<HmNodeKey>(null);

  const era = HISTORICAL_ERAS.find((item) => item.id === selectedId) ?? HISTORICAL_ERAS[3];

  const handleSelectEra = (id: string) => {
    setSelectedId(id);
    setFocusedNode(null);
  };

  return (
    <section className="dm-widget glass-panel" aria-label="Historical Materialism Interactive Chart">
      {/* Compact 3-Card Guide */}
      <div className="dm-guide-strip" aria-label="Core historical materialism concepts">
        <div className="dm-guide-step">
          <span className="dm-guide-num">1</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Material Base (How We Live)</strong>
            <span className="dm-guide-text">
              Tools, workplaces, and who owns them form the foundation of society.
            </span>
          </div>
        </div>
        <div className="dm-guide-step">
          <span className="dm-guide-num">2</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Superstructure (Ideas and Rules)</strong>
            <span className="dm-guide-text">
              Laws, government, schools, and media grow out of that economic Base.
            </span>
          </div>
        </div>
        <div className="dm-guide-step">
          <span className="dm-guide-num">3</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Why History Shifts</strong>
            <span className="dm-guide-text">
              When new tools outgrow old ownership rules, society reorganizes into a new era.
            </span>
          </div>
        </div>
      </div>

      {/* Timeline Era Selector with CSS Arrows */}
      <div className="hm-timeline-bar">
        <span className="dm-scenario-label">Select an era:</span>
        <div className="hm-timeline-track" role="tablist" aria-label="Modes of production">
          {HISTORICAL_ERAS.map((item, idx) => {
            const isActive = item.id === era.id;
            return (
              <React.Fragment key={item.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectEra(item.id)}
                  className={`dm-scenario-pill ${isActive ? 'active' : ''}`}
                >
                  <span className="dm-scenario-pill-title">{item.label}</span>
                  <span className="dm-scenario-pill-era">{item.period}</span>
                </button>
                {idx < HISTORICAL_ERAS.length - 1 && (
                  <span className="css-arrow-right-sm" aria-hidden="true">
                    <span className="css-arrow-right-sm-shaft" />
                    <span className="css-arrow-right-sm-head" />
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main Base & Superstructure Chart */}
      <div className="dm-chart-frame">
        <div className="dm-chart-header">
          <h2 className="dm-chart-title">
            {era.label}: Base and Superstructure
          </h2>
          <p className="dm-chart-subtitle">
            {era.summary}{' '}
            <span className="dm-hover-hint">(Hover or tap any box or arrow for details)</span>
          </p>
        </div>

        {/* Top Tier: Superstructure */}
        <div className="hm-superstructure-row">
          <button
            type="button"
            onClick={() =>
              setFocusedNode(focusedNode === 'superstructure' ? null : 'superstructure')
            }
            className={`dm-node hm-node-superstructure ${
              focusedNode === 'superstructure' ? 'is-focused' : ''
            }`}
          >
            <span className="dm-node-tag">Superstructure (Laws, State, Culture)</span>
            <strong className="dm-node-heading">{era.superstructure.title}</strong>
            <span className="dm-node-detail">{era.superstructure.detail}</span>
          </button>
        </div>

        {/* Middle: Interactive Bidirectional CSS Arrows */}
        <div className="hm-arrows-row">
          <button
            type="button"
            onClick={() => setFocusedNode(focusedNode === 'baseShapes' ? null : 'baseShapes')}
            className={`hm-arrow-pair hm-arrow-btn ${
              focusedNode === 'baseShapes' ? 'is-focused' : ''
            }`}
          >
            <div className="css-arrow-up" aria-hidden="true">
              <span className="css-arrow-head-up" />
              <span className="css-arrow-shaft-v hm-shaft-up" />
            </div>
            <span className="hm-arrow-caption">Base shapes and limits</span>
            <span className="dm-node-detail">{era.baseShapes}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setFocusedNode(
                focusedNode === 'superstructureProtects' ? null : 'superstructureProtects'
              )
            }
            className={`hm-arrow-pair hm-arrow-btn ${
              focusedNode === 'superstructureProtects' ? 'is-focused' : ''
            }`}
          >
            <span className="hm-arrow-caption">Superstructure protects</span>
            <div className="css-arrow-down css-arrow-down-short" aria-hidden="true">
              <span className="css-arrow-shaft-v hm-shaft-down" />
              <span className="css-arrow-head-down" />
            </div>
            <span className="dm-node-detail">{era.superstructureProtects}</span>
          </button>
        </div>

        {/* Bottom Tier: Economic Base */}
        <div className="hm-base-box">
          <div className="hm-base-label">Economic Base (Foundation of Society)</div>
          <div className="hm-base-grid">
            <button
              type="button"
              onClick={() => setFocusedNode(focusedNode === 'forces' ? null : 'forces')}
              className={`dm-node hm-node-base ${focusedNode === 'forces' ? 'is-focused' : ''}`}
            >
              <span className="dm-node-tag">Forces of Production (Tools and Labor)</span>
              <strong className="dm-node-heading">{era.forces.title}</strong>
              <span className="dm-node-detail">{era.forces.detail}</span>
            </button>

            <button
              type="button"
              onClick={() => setFocusedNode(focusedNode === 'relations' ? null : 'relations')}
              className={`dm-node hm-node-base ${
                focusedNode === 'relations' ? 'is-focused' : ''
              }`}
            >
              <span className="dm-node-tag">Relations of Production (Ownership)</span>
              <strong className="dm-node-heading">{era.relations.title}</strong>
              <span className="dm-node-detail">{era.relations.detail}</span>
            </button>
          </div>
        </div>

        {/* Bottom Transition Note */}
        <div className="dm-bottom-row" style={{ marginTop: '10px' }}>
          <div className="dm-cycle-note">
            <span className="css-arrow-loop" aria-hidden="true">
              <span className="css-arrow-loop-shaft" />
              <span className="css-arrow-loop-head" />
            </span>
            <span className="dm-cycle-text">
              <strong>Next Shift:</strong> {era.driver}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
