import React, { useState, useEffect, useRef } from 'react';
import type { TimelinePhase, Citation } from '../data/history/types';
import { resolveHistoryCitation } from '../data/citations/citationsData';
import { FormattedText } from './FormattedText';
import {
  ArrowLeft,
  ArrowRight,
  Users,
  ChevronLeft,
  ChevronRight,
  List,
  Layers,
} from 'lucide-react';

import { CopyImageButton } from './CopyImageButton';
import { generateTimelineEventCardCanvas } from '../utils/shareCardCanvas';

interface TimelineViewProps {
  timeline: TimelinePhase[];
  sources?: Citation[];
  countryName?: string;
  flagUrl?: string;
  coverImage?: string;
  onJumpToCitation?: (citationNum: string) => void;
}

const CATEGORY_BADGE_MAP: Record<string, { label: string; className: string }> = {
  revolution: { label: 'Revolution', className: 'cat-revolution' },
  policies: { label: 'Policy and Economy', className: 'cat-policies' },
  successes: { label: 'Achievements', className: 'cat-successes' },
  challenges: { label: 'Contradictions', className: 'cat-challenges' },
  legacy: { label: 'Legacy', className: 'cat-legacy' },
};

export const TimelineView: React.FC<TimelineViewProps> = ({
  timeline,
  sources: _sources,
  countryName,
  flagUrl,
  coverImage,
  onJumpToCitation,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [viewMode, setViewMode] = useState<'focused' | 'chronology'>('focused');
  const stageRef = useRef<HTMLDivElement>(null);
  const spineNodeRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const yearPillRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  const goToIndex = (targetIdx: number) => {
    if (targetIdx < 0 || targetIdx >= timeline.length || targetIdx === activeIdx) return;
    setDirection(targetIdx > activeIdx ? 'next' : 'prev');
    setActiveIdx(targetIdx);
  };

  useEffect(() => {
    setActiveIdx(0);
  }, [timeline]);

  useEffect(() => {
    if (viewMode !== 'focused') return;
    const spineEl = spineNodeRefs.current.get(activeIdx);
    if (spineEl) {
      spineEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    const pillEl = yearPillRefs.current.get(activeIdx);
    if (pillEl) {
      pillEl.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
    const cardEl = stageRef.current?.querySelector('.dynamic-node-card');
    if (cardEl) {
      cardEl.scrollTop = 0;
    }
  }, [activeIdx, viewMode]);

  useEffect(() => {
    if (viewMode !== 'focused') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        if (activeIdx < timeline.length - 1) {
          e.preventDefault();
          goToIndex(activeIdx + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        if (activeIdx > 0) {
          e.preventDefault();
          goToIndex(activeIdx - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIdx, timeline.length, viewMode]);

  const activePhase = timeline[activeIdx];

  const renderCitationBadge = onJumpToCitation
    ? (citationNum: string) => {
        const matchedSource = _sources?.find((s) => String(s.id) === citationNum);
        return (
          <a
            href={`#history-citation-${citationNum}`}
            className="faq-citation-badge-link"
            onClick={(e) => {
              e.preventDefault();
              onJumpToCitation(citationNum);
            }}
            title={
              matchedSource
                ? `Jump to Source [${citationNum}]: ${matchedSource.label}`
                : `Jump to Source [${citationNum}]`
            }
          >
            [{citationNum}]
          </a>
        );
      }
    : undefined;

  const renderPhaseCard = (phase: TimelinePhase, idx: number, isChronology = false) => {
    const catInfo = phase.categoryTag ? CATEGORY_BADGE_MAP[phase.categoryTag] : null;
    return (
      <div
        key={isChronology ? phase.id : `${phase.id}-${direction}`}
        className={`dynamic-node-card editorial-timeline-card glass-panel ${
          !isChronology ? (direction === 'next' ? 'anim-spawn-next' : 'anim-spawn-prev') : ''
        }`}
      >
        <div className="node-card-header">
          <div className="node-card-meta-row">
            <div className="node-card-badges">
              <span className="node-era-index-pill">
                Era {idx + 1} of {timeline.length}
              </span>
              <span className="node-period-pill">{phase.period}</span>
              {catInfo && (
                <span className={`node-category-pill ${catInfo.className}`}>
                  {catInfo.label}
                </span>
              )}
            </div>

            <div className="node-card-actions">
              {isChronology && (
                <button
                  className="timeline-focus-jump-btn"
                  onClick={() => {
                    setActiveIdx(idx);
                    setViewMode('focused');
                  }}
                  title="Open in Focused Era view"
                >
                  Focus Era
                </button>
              )}
              <CopyImageButton
                id={`copy-timeline-${phase.id}`}
                onGenerateCanvas={() =>
                  generateTimelineEventCardCanvas({
                    countryName: countryName || 'Socialist History',
                    flagUrl,
                    coverImage,
                    title: phase.title,
                    period: phase.period,
                    summary: phase.summary,
                    details: phase.details,
                    keyFigures: phase.keyFigures,
                    sources: _sources?.map(resolveHistoryCitation),
                    citationIds: phase.citationIds,
                  })
                }
              />
            </div>
          </div>

          <h3 className="node-card-title">{phase.title}</h3>

          {phase.keyFigures && phase.keyFigures.length > 0 && (
            <div className="card-header-key-figures">
              <div className="compact-key-figures-inline">
                <Users className="btn-tiny-icon text-gold" style={{ flexShrink: 0 }} />
                <span className="compact-label">Key Figures</span>
                <div className="card-key-figures-pills-wrap">
                  {phase.keyFigures.map((f, i) => (
                    <span key={i} className="meta-pill figure-pill">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="node-card-summary">
          <FormattedText text={phase.summary} paragraphClassName="summary-text" renderCitation={renderCitationBadge} />
        </div>

        <div className="node-card-details">
          <h5 className="details-header-label">Historical Analysis and Dialectics</h5>
          <div className="details-text-wrapper">
            <FormattedText text={phase.details} paragraphClassName="details-paragraph" renderCitation={renderCitationBadge} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="dynamic-timeline-stage" ref={stageRef} tabIndex={0}>
      {/* Clean Unified Control Bar */}
      <div className="timeline-top-control-bar">
        <div className="timeline-mode-switch" role="group" aria-label="Timeline view mode">
          <button
            className={`timeline-mode-btn ${viewMode === 'focused' ? 'active' : ''}`}
            onClick={() => setViewMode('focused')}
            title="Read one era at a time with sidebar index"
          >
            <Layers className="btn-tiny-icon" />
            <span>Focused</span>
          </button>
          <button
            className={`timeline-mode-btn ${viewMode === 'chronology' ? 'active' : ''}`}
            onClick={() => setViewMode('chronology')}
            title="Scroll through all eras continuously"
          >
            <List className="btn-tiny-icon" />
            <span>Full Timeline</span>
          </button>
        </div>

        {viewMode === 'focused' && (
          <>
            <div className="timeline-year-pills-row" aria-label="Quick era jump">
              {timeline.map((phase, idx) => (
                <button
                  key={phase.id}
                  ref={(el) => {
                    if (el) yearPillRefs.current.set(idx, el);
                  }}
                  className={`timeline-year-pill ${idx === activeIdx ? 'active' : ''}`}
                  onClick={() => goToIndex(idx)}
                  title={`${phase.period}: ${phase.title}`}
                >
                  <span>{phase.period}</span>
                </button>
              ))}
            </div>

            <div className="timeline-step-buttons">
              <button
                className="timeline-step-btn"
                onClick={() => goToIndex(activeIdx - 1)}
                disabled={activeIdx === 0}
                title="Previous Era (Arrow Up / Left)"
                aria-label="Previous Era"
              >
                <ChevronLeft className="btn-small-icon" />
              </button>
              <span className="timeline-step-counter">
                {activeIdx + 1}/{timeline.length}
              </span>
              <button
                className="timeline-step-btn"
                onClick={() => goToIndex(activeIdx + 1)}
                disabled={activeIdx === timeline.length - 1}
                title="Next Era (Arrow Down / Right)"
                aria-label="Next Era"
              >
                <ChevronRight className="btn-small-icon" />
              </button>
            </div>
          </>
        )}

        {viewMode === 'chronology' && (
          <span className="timeline-chronology-hint">
            Showing all {timeline.length} historical eras in chronological order
          </span>
        )}
      </div>

      {viewMode === 'focused' ? (
        <div className="dynamic-stage-content-grid">
          {/* Compact Editorial Era Rail */}
          <nav className="dynamic-spine-column" aria-label="Timeline eras">
            <div className="spine-vertical-line" />
            {timeline.map((phase, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              return (
                <button
                  key={phase.id}
                  ref={(el) => {
                    if (el) spineNodeRefs.current.set(idx, el);
                  }}
                  className={`spine-node-button ${isActive ? 'active' : ''} ${isPassed ? 'passed' : ''}`}
                  onClick={() => goToIndex(idx)}
                  title={`${phase.period}: ${phase.title}`}
                >
                  <div className="spine-node-dot">
                    <div className="dot-core" />
                  </div>
                  <div className="spine-node-info">
                    <span className="node-period-label">{phase.period}</span>
                    <span className="node-title-snippet">{phase.title}</span>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Focused Era Reading Viewport */}
          <div className="dynamic-card-viewport">
            {activePhase && (
              <>
                {renderPhaseCard(activePhase, activeIdx, false)}

                <div className="timeline-compact-bottom-bar">
                  <div className="compact-bar-nav-left">
                    {activeIdx > 0 ? (
                      <button
                        className="compact-nav-btn"
                        onClick={() => goToIndex(activeIdx - 1)}
                      >
                        <ArrowLeft className="btn-tiny-icon text-gold" />
                        <span className="compact-nav-meta">
                          <span className="compact-nav-dir">Previous</span>
                          <span className="compact-nav-period">{timeline[activeIdx - 1].period}</span>
                        </span>
                      </button>
                    ) : (
                      <span className="compact-nav-spacer" />
                    )}
                  </div>

                  <div className="compact-bar-progress-dots" aria-hidden="true">
                    {timeline.map((p, idx) => (
                      <button
                        key={p.id}
                        className={`progress-dot-btn ${idx === activeIdx ? 'active' : idx < activeIdx ? 'passed' : ''}`}
                        onClick={() => goToIndex(idx)}
                        title={p.period}
                      />
                    ))}
                  </div>

                  <div className="compact-bar-nav-right">
                    {activeIdx < timeline.length - 1 ? (
                      <button
                        className="compact-nav-btn"
                        onClick={() => goToIndex(activeIdx + 1)}
                      >
                        <span className="compact-nav-meta align-right">
                          <span className="compact-nav-dir">Next</span>
                          <span className="compact-nav-period">{timeline[activeIdx + 1].period}</span>
                        </span>
                        <ArrowRight className="btn-tiny-icon text-gold" />
                      </button>
                    ) : (
                      <span className="compact-nav-spacer" />
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        /* Full Continuous Chronology Feed */
        <div className="timeline-chronology-feed">
          <div className="chronology-spine-line" />
          {timeline.map((phase, idx) => (
            <div key={phase.id} className="chronology-item-row">
              <div className="chronology-marker-col">
                <div className="chronology-marker-dot" />
                <span className="chronology-marker-period">{phase.period}</span>
              </div>
              <div className="chronology-card-col">
                {renderPhaseCard(phase, idx, true)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
