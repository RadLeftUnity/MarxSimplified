import React, { useState } from 'react';
import { AlertTriangle, Lock, RotateCcw, CheckCircle2, Unlock, Undo2, Trophy } from 'lucide-react';
import { CONTRADICTION_SCENARIOS } from '../../data/learn/contradictionsData';
import type { FlowchartNodeData } from '../../data/learn/contradictionsData';
import { ContradictionTypesVisualPuzzle, ContradictionMisconceptions } from './ContradictionTypesVisualPuzzle';

interface PuzzleSnapshot {
  resolvedIds: string[];
  triggeredEmergentIds: string[];
  reversedIds: string[];
  emergentAlert: string | null;
}

export const ContradictionsWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visual-types' | 'misconceptions' | 'strategy-puzzle'>('visual-types');
  const [selectedId, setSelectedId] = useState<string>(CONTRADICTION_SCENARIOS[0].id);
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);
  const [triggeredEmergentIds, setTriggeredEmergentIds] = useState<string[]>([]);
  const [reversedIds, setReversedIds] = useState<string[]>([]);
  const [history, setHistory] = useState<PuzzleSnapshot[]>([]);
  const [emergentAlert, setEmergentAlert] = useState<string | null>(null);
  const [blockedAlertId, setBlockedAlertId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const scenario =
    CONTRADICTION_SCENARIOS.find((s) => s.id === selectedId) ?? CONTRADICTION_SCENARIOS[0];

  const baseNodes = scenario.nodes.filter((n) => !n.emergent);
  const activeEmergentNodes = scenario.nodes.filter(
    (n) => Boolean(n.emergent) && triggeredEmergentIds.includes(n.id)
  );
  const visibleNodes = [...baseNodes, ...activeEmergentNodes];

  const clearSelection = () => {
    setResolvedIds([]);
    setTriggeredEmergentIds([]);
    setReversedIds([]);
    setHistory([]);
    setEmergentAlert(null);
    setBlockedAlertId(null);
    setHoveredId(null);
  };

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    clearSelection();
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setResolvedIds(prev.resolvedIds);
    setTriggeredEmergentIds(prev.triggeredEmergentIds);
    setReversedIds(prev.reversedIds);
    setEmergentAlert(prev.emergentAlert);
    setHistory((h) => h.slice(0, -1));
    setBlockedAlertId(null);
  };

  const isNodeResolved = (id: string) => resolvedIds.includes(id);

  const getActiveBlockers = (node: FlowchartNodeData): string[] => {
    const baseReqs = node.requires.filter((reqId) => !isNodeResolved(reqId));
    const emergentReqs = activeEmergentNodes
      .filter(
        (em) =>
          !isNodeResolved(em.id) &&
          (em.emergent?.blocksNodes.includes(node.id) ||
            em.emergent?.reversesNodes?.includes(node.id))
      )
      .map((em) => em.id);
    return Array.from(new Set([...baseReqs, ...emergentReqs]));
  };

  const isNodeBlocked = (node: FlowchartNodeData) =>
    !isNodeResolved(node.id) && getActiveBlockers(node).length > 0;

  const inspectedNode = visibleNodes.find((n) => n.id === hoveredId);
  const highlightedPrereqs = inspectedNode
    ? [
        ...inspectedNode.requires,
        ...activeEmergentNodes
          .filter(
            (em) =>
              em.emergent?.blocksNodes.includes(inspectedNode.id) ||
              em.emergent?.reversesNodes?.includes(inspectedNode.id)
          )
          .map((em) => em.id),
      ]
    : [];

  const highlightedAffectedByEmergent =
    inspectedNode?.emergent && !isNodeResolved(inspectedNode.id)
      ? [
          ...(inspectedNode.emergent.blocksNodes ?? []),
          ...(inspectedNode.emergent.reversesNodes ?? []),
        ]
      : [];

  const activeEmergentTargetIds = new Set(
    activeEmergentNodes
      .filter((em) => !isNodeResolved(em.id))
      .flatMap((em) => [
        ...(em.emergent?.blocksNodes ?? []),
        ...(em.emergent?.reversesNodes ?? []),
      ])
  );

  const handleResolveNode = (node: FlowchartNodeData) => {
    if (isNodeBlocked(node)) {
      setBlockedAlertId(node.id);
      setTimeout(() => setBlockedAlertId((prev) => (prev === node.id ? null : prev)), 2200);
      return;
    }

    setHistory((h) => [
      ...h,
      { resolvedIds, triggeredEmergentIds, reversedIds, emergentAlert },
    ]);
    setBlockedAlertId(null);

    let nextResolved = resolvedIds.includes(node.id) ? resolvedIds : [...resolvedIds, node.id];
    let nextReversed = reversedIds.filter((id) => id !== node.id);
    let nextTriggered = triggeredEmergentIds;
    let nextAlert: string | null = null;

    // If resolving an emergent pushback, clear reversed highlight on its target nodes
    if (node.emergent?.reversesNodes) {
      nextReversed = nextReversed.filter((id) => !node.emergent?.reversesNodes?.includes(id));
    }

    // Check if resolving this node spawns any emergent contradiction (only once per run)
    const newlyTriggered = scenario.nodes.filter((candidate) => {
      if (!candidate.emergent) return false;
      if (triggeredEmergentIds.includes(candidate.id)) return false;
      if (candidate.emergent.onResolve !== node.id) return false;
      if (candidate.emergent.ifUnresolved && nextResolved.includes(candidate.emergent.ifUnresolved)) {
        return false;
      }
      return true;
    });

    if (newlyTriggered.length > 0) {
      const triggered = newlyTriggered[0];
      nextTriggered = [...triggeredEmergentIds, ...newlyTriggered.map((n) => n.id)];
      const toReverse = triggered.emergent?.reversesNodes ?? [];
      if (toReverse.length > 0) {
        nextResolved = nextResolved.filter((id) => !toReverse.includes(id));
        nextReversed = Array.from(new Set([...nextReversed, ...toReverse]));
      }
      nextAlert = `${triggered.title}: ${triggered.emergent?.reason ?? ''}`;
    }

    setResolvedIds(nextResolved);
    setTriggeredEmergentIds(nextTriggered);
    setReversedIds(nextReversed);
    setEmergentAlert(nextAlert);
  };

  const getNodeLabel = (id: string) => {
    const target = baseNodes.find((n) => n.id === id);
    if (target?.isGoal) return 'END GOAL';
    const baseIdx = baseNodes.findIndex((n) => n.id === id);
    if (baseIdx !== -1) return `N${baseIdx + 1}`;
    return 'NEW CONTRADICTION';
  };

  const totalNodes = visibleNodes.length;
  const liftedCount = visibleNodes.filter((n) => isNodeResolved(n.id)).length;
  const allSolved = totalNodes > 0 && liftedCount === totalNodes;
  const progressPercent = totalNodes > 0 ? (liftedCount / totalNodes) * 100 : 0;

  const rowNumbers = ([1, 2, 3, 4, 5, 6] as const).filter((r) =>
    baseNodes.some((n) => n.row === r)
  );
  const getRowNodes = (r: number) => baseNodes.filter((n) => n.row === r);

  const resolvedVisibleNodes = visibleNodes.filter((n) => isNodeResolved(n.id));
  const unresolvedVisibleNodes = visibleNodes.filter((n) => !isNodeResolved(n.id));
  const unresolvedPushbacks = activeEmergentNodes.filter((n) => !isNodeResolved(n.id));
  const activeIssues = unresolvedVisibleNodes.filter((n) => !n.emergent && !isNodeBlocked(n));
  const blockedIssues = unresolvedVisibleNodes.filter((n) => !n.emergent && isNodeBlocked(n));

  const renderClauseSpan = (node: FlowchartNodeData, text: string, isAchieved = false) => {
    const cls = isAchieved
      ? 'fc-cond-green'
      : node.nature === 'antagonistic'
      ? 'fc-cond-red'
      : 'fc-cond-yellow';
    return (
      <span key={`${node.id}-${isAchieved ? 'ok' : 'open'}`} className={cls}>
        {text}
      </span>
    );
  };

  const renderJoinedNodes = (nodes: FlowchartNodeData[], isAchieved = false) => {
    return nodes.map((node, i) => {
      const text = isAchieved ? node.achievedClause : node.issueClause;
      const sep =
        i === 0
          ? ''
          : i === nodes.length - 1
          ? nodes.length === 2
            ? ', and '
            : ', and '
          : ', ';
      return (
        <React.Fragment key={`${node.id}-${i}`}>
          {sep}
          {renderClauseSpan(node, text, isAchieved)}
        </React.Fragment>
      );
    });
  };

  const renderSentenceChunks = (
    nodes: FlowchartNodeData[],
    openers: string[],
    chunkSize = 2,
    isAchieved = false
  ) => {
    const chunks: React.ReactNode[] = [];
    for (let i = 0; i < nodes.length; i += chunkSize) {
      const slice = nodes.slice(i, i + chunkSize);
      const opener = openers[Math.min(Math.floor(i / chunkSize), openers.length - 1)];
      chunks.push(
        <React.Fragment key={`chunk-${i}`}>
          {i > 0 ? ' ' : ''}
          {opener}
          {renderJoinedNodes(slice, isAchieved)}.
        </React.Fragment>
      );
    }
    return chunks;
  };

  const conditionsStatus = allSolved
    ? 'Transformed'
    : resolvedVisibleNodes.length === 0
    ? 'Initial Stage'
    : 'In Transition';

  const renderMaterialConditions = (): React.ReactNode => {
    if (allSolved) {
      const finalNodes = resolvedVisibleNodes.slice(-3);
      return (
        <>
          All contradictions in this stage have been resolved. Today,{' '}
          {renderJoinedNodes(finalNodes, true)}, establishing a new material foundation.
        </>
      );
    }

    const parts: React.ReactNode[] = [];

    if (resolvedVisibleNodes.length > 0) {
      parts.push(
        ...renderSentenceChunks(
          resolvedVisibleNodes,
          ['So far, ', 'On top of that, ', 'At the same time, ', 'Furthermore, '],
          2,
          true
        )
      );
    }

    if (activeIssues.length === 1) {
      parts.push(
        <React.Fragment key="active-1">
          {parts.length > 0 ? ' ' : ''}
          {resolvedVisibleNodes.length > 0 ? 'However, right now, ' : 'Right now, '}
          {renderClauseSpan(activeIssues[0], activeIssues[0].issueClause)}.
        </React.Fragment>
      );
    } else if (activeIssues.length === 2) {
      parts.push(
        <React.Fragment key="active-2">
          {parts.length > 0 ? ' ' : ''}
          Right now, {renderClauseSpan(activeIssues[0], activeIssues[0].issueClause)}, while{' '}
          {renderClauseSpan(activeIssues[1], activeIssues[1].issueClause)}.
        </React.Fragment>
      );
    } else if (activeIssues.length > 2) {
      parts.push(
        <React.Fragment key="active-many">
          {parts.length > 0 ? ' ' : ''}
          {renderSentenceChunks(activeIssues, ['Right now, ', 'At the same time, ', 'Meanwhile, '])}
        </React.Fragment>
      );
    }

    if (unresolvedPushbacks.length > 0) {
      parts.push(
        <React.Fragment key="pushbacks">
          {parts.length > 0 ? ' ' : ''}
          {renderSentenceChunks(unresolvedPushbacks, [
            'Reactionary pushback is active: ',
            'In addition, ',
          ])}
        </React.Fragment>
      );
    }

    if (blockedIssues.length > 0) {
      parts.push(
        <React.Fragment key="blocked">
          {parts.length > 0 ? ' ' : ''}
          {renderSentenceChunks(
            blockedIssues,
            [
              'Until higher blockers are lifted, ',
              'Beneath that, ',
              'Further downstream, ',
              'Over the longer term, ',
              'Ultimately, ',
            ],
            2
          )}
        </React.Fragment>
      );
    }

    return parts;
  };

  const renderNode = (node: FlowchartNodeData, labelText: string, tooltipAbove = false) => {
    const resolved = isNodeResolved(node.id);
    const activeBlockers = getActiveBlockers(node);
    const blocked = !resolved && activeBlockers.length > 0;
    const isAntagonistic = node.nature === 'antagonistic';
    const isEmergent = Boolean(node.emergent);
    const isReversed = !resolved && reversedIds.includes(node.id);
    const shaking = blockedAlertId === node.id;
    const isPrereq = highlightedPrereqs.includes(node.id);
    const isAffectedHighlight = highlightedAffectedByEmergent.includes(node.id);
    const isPushbackAffected = !resolved && activeEmergentTargetIds.has(node.id);

    const rolloverText = resolved
      ? node.rollover.resolved
      : blocked
      ? node.rollover.blocked
      : node.rollover.active;

    const reqLabels = activeBlockers.map((r) => getNodeLabel(r)).join(', ');
    const affectsLabels = isEmergent
      ? Array.from(
          new Set([
            ...(node.emergent?.reversesNodes ?? []).map((id) => `${getNodeLabel(id)} (Reversed)`),
            ...(node.emergent?.blocksNodes ?? []).map((id) => `${getNodeLabel(id)} (Blocked)`),
          ])
        ).join(', ')
      : '';

    return (
      <div
        key={node.id}
        className={`fc-mini-node ${
          resolved ? 'is-resolved' : blocked ? 'is-blocked' : 'is-unlocked'
        } ${node.isGoal && !resolved ? 'is-goal' : ''} ${
          isEmergent && !resolved ? 'is-emergent' : ''
        } ${
          isReversed ? 'is-reversed' : ''
        } ${isPushbackAffected ? 'is-pushback-affected' : ''} ${
          isAffectedHighlight ? 'is-affected-highlight' : ''
        } ${shaking ? 'is-shaking' : ''} ${isPrereq ? 'is-prereq-highlight' : ''}`}
        onMouseEnter={() => setHoveredId(node.id)}
        onMouseLeave={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
      >
        <div
          className={`fc-type-ribbon ${
            isEmergent && !resolved
              ? 'ribbon-emergent'
              : isAntagonistic
              ? 'ribbon-antagonistic'
              : 'ribbon-dialogue'
          }`}
          title={
            isAntagonistic
              ? 'Antagonistic Contradiction (Resolved by Struggle)'
              : 'Non-Antagonistic Contradiction (Resolved by Negotiation)'
          }
        >
          {isAntagonistic ? 'Antagonistic' : 'Non-Antagonistic'}
        </div>

        <div className="fc-mini-top">
          <span className="fc-mini-badge">
            {resolved ? (
              <CheckCircle2 size={11} />
            ) : blocked ? (
              <Lock size={10} />
            ) : isEmergent ? (
              <AlertTriangle size={10} />
            ) : (
              <Unlock size={10} />
            )}
            <span>{isReversed ? `${labelText} (Reversed)` : labelText}</span>
          </span>
          <span
            className={`fc-nature-dot ${isAntagonistic ? 'dot-antagonistic' : 'dot-dialogue'}`}
            title={isAntagonistic ? 'Antagonistic (Struggle)' : 'Non-Antagonistic (Negotiation)'}
          />
        </div>

        <div className="fc-mini-title">{node.title}</div>
        {isEmergent && !resolved && affectsLabels && (
          <div className="fc-emergent-affects">Affects {affectsLabels}</div>
        )}

        <div className="fc-mini-footer">
          {resolved ? (
            <span className="fc-mini-done">Resolved</span>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleResolveNode(node);
              }}
              className={`fc-mini-btn ${blocked ? 'btn-locked' : 'btn-ready'}`}
            >
              {blocked ? `Needs ${reqLabels}` : node.actionLabel}
            </button>
          )}
        </div>

        {/* Rich State-Aware Rollover Popover */}
        <div
          className={`dm-node-detail fc-rich-tooltip ${
            tooltipAbove ? 'fc-tooltip-above' : 'fc-tooltip-below'
          }`}
        >
          <div className="fc-tooltip-duel">
            <span>{node.sideA}</span>
            <span className="fc-tooltip-vs">{isAntagonistic ? 'vs.' : 'and'}</span>
            <span>{node.sideB}</span>
          </div>
          <div className="fc-tooltip-body">{rolloverText}</div>
          {shaking && (
            <div className="ct-blocked-alert">
              {activeBlockers.some((id) => activeEmergentNodes.some((em) => em.id === id))
                ? 'Blocked by Emergent Pushback! Counter the pushback first.'
                : node.blockedReason}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderConnector = (
    topNodes: FlowchartNodeData[],
    bottomNodes: FlowchartNodeData[],
    busWidthClass: string
  ) => {
    const anyTopResolved = topNodes.some((n) => isNodeResolved(n.id));
    return (
      <div className="fc-box-connector" aria-hidden="true">
        <div
          className={`fc-stems-grid fc-stems-${topNodes.length} ${
            topNodes.length === 1 ? 'fc-stems-center' : ''
          }`}
        >
          {topNodes.map((n) => (
            <div key={n.id} className="fc-stem-cell">
              <span className={`fc-stem-line ${isNodeResolved(n.id) ? 'is-open' : 'is-locked'}`} />
            </div>
          ))}
        </div>

        <div className={`fc-shared-bus ${busWidthClass} ${anyTopResolved ? 'is-open' : 'is-locked'}`} />

        <div
          className={`fc-drops-grid fc-drops-${bottomNodes.length} ${
            bottomNodes.length === 2 ? 'fc-drops-2-centered' : ''
          }`}
        >
          {bottomNodes.map((n) => {
            const unlocked = !isNodeBlocked(n);
            return (
              <div key={n.id} className="fc-drop-cell">
                <span className={`fc-drop-line ${unlocked ? 'is-open' : 'is-locked'}`}>
                  <span className="fc-drop-head" />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section className="dm-widget glass-panel" aria-label="Contradictions Interactive Guide">
      <div className="ct-main-tabs" role="tablist" aria-label="Contradictions learning modes">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'visual-types'}
          className={`ct-main-tab ${activeTab === 'visual-types' ? 'active' : ''}`}
          onClick={() => setActiveTab('visual-types')}
          id="ct-tab-visual-types"
        >
          <span>Contradiction Types</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'misconceptions'}
          className={`ct-main-tab ${activeTab === 'misconceptions' ? 'active' : ''}`}
          onClick={() => setActiveTab('misconceptions')}
          id="ct-tab-misconceptions"
        >
          <span>Common Misconceptions</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'strategy-puzzle'}
          className={`ct-main-tab ${activeTab === 'strategy-puzzle' ? 'active' : ''}`}
          onClick={() => setActiveTab('strategy-puzzle')}
          id="ct-tab-strategy-puzzle"
        >
          <span>Contradiction Examples</span>
        </button>
      </div>

      {activeTab === 'visual-types' ? (
        <ContradictionTypesVisualPuzzle />
      ) : activeTab === 'misconceptions' ? (
        <ContradictionMisconceptions />
      ) : (
        <>
          <div className="ct-single-guide-box" aria-label="Simulation note">
            <p className="ct-single-guide-text">
              These interactive scenarios are simplified schematic simulations designed to
              illustrate how contradictions interact, block, and shift over time. Real historical
              events are far more complex, fluid, and multi-layered than any flowchart model.
            </p>
          </div>

          {/* Scenario Selector & Puzzle Controls */}
      <div className="sv-controls-top">
        <div className="dm-scenario-bar sv-preset-bar">
          <span className="dm-scenario-label">Choose a scenario</span>
          <div className="dm-scenario-pills" role="tablist" aria-label="Contradiction scenarios">
            {CONTRADICTION_SCENARIOS.map((item) => {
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

        <div className="fc-puzzle-actions">
          <button
            type="button"
            onClick={handleUndo}
            className="ct-reset-btn"
            disabled={history.length === 0}
            title="Undo last move"
          >
            <Undo2 size={14} />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={clearSelection}
            className="ct-reset-btn"
            disabled={history.length === 0 && activeEmergentNodes.length === 0}
            title="Reset puzzle"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Flowchart Canvas */}
      <div className="dm-chart-frame">
        <div className="ct-frame-top">
          <div className="ct-frame-titles">
            <h2 className="dm-chart-title">{scenario.label}</h2>
            <p className="ct-frame-subtitle">
              {scenario.summary}{' '}
              <span className="dm-hover-hint">(Hover a node to inspect clashes and blockers)</span>
            </p>
          </div>
          <div className="fc-puzzle-hud">
            <span className="fc-hud-stat">Moves {history.length}</span>
            <span className="fc-hud-stat">Pushbacks {triggeredEmergentIds.length}</span>
            <div className="ct-progress-box">
              <span className="ct-progress-label">
                {liftedCount} / {totalNodes} Resolved
              </span>
              <div className="ct-progress-track">
                <div className="ct-progress-fill" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          </div>
        </div>

        {allSolved && (
          <div className="fc-victory-banner" role="status">
            <Trophy size={15} />
            <span>
              <strong>Transformation Complete in {history.length} moves!</strong>{' '}
              {triggeredEmergentIds.length === 0
                ? 'Clean Strategy: you prevented avoidable reactionary pushbacks.'
                : `You overcame ${triggeredEmergentIds.length} reactionary pushback(s) to reach the final stage.`}
            </span>
          </div>
        )}

        {!allSolved && emergentAlert && (
          <div className="fc-emergent-banner" role="status">
            <AlertTriangle size={14} />
            <span>
              <strong>Pushback Triggered:</strong> {emergentAlert}
            </span>
          </div>
        )}

        {/* Live Material Conditions Box */}
        <div className="fc-conditions-box" aria-live="polite">
          <div className="fc-conditions-header">
            <span className="fc-conditions-title">Material Conditions</span>
            <span
              className={`fc-conditions-status ${
                allSolved
                  ? 'status-done'
                  : unresolvedPushbacks.length > 0
                  ? 'status-alert'
                  : 'status-active'
              }`}
            >
              {conditionsStatus}
            </span>
          </div>
          <p className="fc-conditions-text">{renderMaterialConditions()}</p>
        </div>

        <div className="fc-compact-canvas">
          {rowNumbers.map((rowNum, rowIdx) => {
            const currentNodes = getRowNodes(rowNum);
            const nextRowNum = rowNumbers[rowIdx + 1];
            const nextNodes = nextRowNum ? getRowNodes(nextRowNum) : null;
            const isChainedPair =
              currentNodes.length === 2 &&
              !currentNodes[0].isGoal &&
              currentNodes[1].requires.includes(currentNodes[0].id);

            return (
              <React.Fragment key={rowNum}>
                <div
                  className={`fc-grid-row fc-grid-row-${currentNodes.length} ${
                    isChainedPair ? 'fc-row2-chained' : ''
                  }`}
                >
                  {currentNodes.map((node, i) => (
                    <React.Fragment key={node.id}>
                      {renderNode(node, getNodeLabel(node.id), rowNum >= 3)}
                      {i === 0 && isChainedPair && (
                        <div
                          className={`fc-inline-arrow ${
                            isNodeResolved(currentNodes[0].id) ? 'is-open' : 'is-locked'
                          }`}
                          aria-hidden="true"
                        >
                          <span className="fc-inline-shaft" />
                          <span className="fc-inline-head" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {rowNum === 3 && activeEmergentNodes.length > 0 && (
                  <div className="fc-emergent-zone">
                    <div
                      className={`fc-grid-row ${
                        activeEmergentNodes.length > 1 ? 'fc-grid-row-2' : 'fc-grid-row-1'
                      }`}
                    >
                      {activeEmergentNodes.map((node) =>
                        renderNode(node, 'NEW CONTRADICTION', true)
                      )}
                    </div>
                  </div>
                )}

                {nextNodes &&
                  renderConnector(
                    currentNodes,
                    nextNodes,
                    currentNodes.length === 1 || nextNodes.length === 1 ? 'fc-bus-66' : 'fc-bus-75'
                  )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Mini Legend */}
        <div className="ct-legend-bar">
          <span className="ct-legend-item">
            <span className="fc-nature-dot dot-antagonistic" />
            <strong>Antagonistic</strong> (Struggle)
          </span>
          <span className="ct-legend-item">
            <span className="fc-nature-dot dot-dialogue" />
            <strong>Non-Antagonistic</strong> (Negotiation)
          </span>
          <span className="ct-legend-item">
            <span className="fc-prereq-swatch" />
            <strong>Highlighted</strong> = Prerequisite of hovered node
          </span>
        </div>
      </div>
        </>
      )}
    </section>
  );
};
