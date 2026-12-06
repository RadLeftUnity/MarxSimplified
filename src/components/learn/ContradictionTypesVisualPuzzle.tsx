import React, { useState } from 'react';
import { Swords, Handshake, Compass, RefreshCw, ArrowRight, ArrowLeftRight, AlertCircle } from 'lucide-react';

interface RolloverItem {
  id: string;
  title: string;
  detail: string;
}

const ROLLOVER_DETAILS: Record<string, RolloverItem> = {
  'ant-left': {
    id: 'ant-left',
    title: 'Exploiting Class (Capital / Landlords)',
    detail:
      'Owns private means of production and appropriates surplus value; its material survival depends on preserving exploitation.',
  },
  'ant-arrow': {
    id: 'ant-arrow',
    title: 'External Antagonism (Class Struggle)',
    detail:
      'Because the two classes have irreconcilable material interests, the contradiction is resolved through mass struggle and a shift in state power.',
  },
  'ant-right': {
    id: 'ant-right',
    title: 'Working Class (Proletariat / Peasantry)',
    detail:
      'Produces social wealth without owning productive property; its material interest lies in abolishing class exploitation.',
  },
  'ant-outcome': {
    id: 'ant-outcome',
    title: 'Qualitative Transformation',
    detail:
      'Resolution replaces the old class structure with a new mode of production rather than preserving the old balance.',
  },
  'non-left': {
    id: 'non-left',
    title: 'Working People (Group A)',
    detail:
      'One section of the working people with immediate practical needs or priorities that differ from another allied group.',
  },
  'non-arrow': {
    id: 'non-arrow',
    title: 'Dialogue, Criticism, and Adjustment',
    detail:
      'Non-antagonistic contradictions among allied groups are resolved peacefully through democratic discussion, planning, and mutual concessions.',
  },
  'non-right': {
    id: 'non-right',
    title: 'Working People (Group B)',
    detail:
      'Another section of the working people whose fundamental long-term class interests align with Group A despite differing day-to-day needs.',
  },
  'non-outcome': {
    id: 'non-outcome',
    title: 'Strengthened Unity',
    detail:
      'Resolving internal tensions through policy balance and cooperation deepens solidarity instead of fracturing the movement.',
  },
  'pri-main': {
    id: 'pri-main',
    title: 'Principal Contradiction',
    detail:
      'In any complex process, one contradiction plays the leading, decisive role and shapes the development of all others.',
  },
  'pri-arrow': {
    id: 'pri-arrow',
    title: 'Determining Influence',
    detail:
      'As Mao Zedong explains in On Contradiction, once you grasp the principal contradiction, all secondary problems become easier to untangle.',
  },
  'pri-sub': {
    id: 'pri-sub',
    title: 'Secondary Contradictions',
    detail:
      'Real internal or regional tensions that occupy a subordinate position while the principal contradiction dominates the stage.',
  },
  'mut-dom': {
    id: 'mut-dom',
    title: 'Principal (Dominant) Aspect',
    detail:
      'The side of a contradiction that currently holds the upper hand and defines the prevailing character of a system.',
  },
  'mut-arrow': {
    id: 'mut-arrow',
    title: 'Struggle and Quantitative-Qualitative Shift',
    detail:
      'Opposites are not frozen; as material conditions change, the rising force accumulates strength until a qualitative turning point occurs.',
  },
  'mut-sub': {
    id: 'mut-sub',
    title: 'Secondary (Rising) Aspect',
    detail:
      'The emerging force within the old system that grows through struggle and eventually supersedes the old dominant pole.',
  },
  'mut-outcome': {
    id: 'mut-outcome',
    title: 'Reversal of Positions',
    detail:
      'Under definite historical conditions, each pole transforms into its opposite: what was subordinate becomes dominant.',
  },
};

const MISCONCEPTIONS: Array<{ myth: string; reality: string }> = [
  {
    myth: 'Only the principal contradiction matters; secondary ones can be ignored.',
    reality:
      'While one principal contradiction plays the leading role in a given stage, secondary contradictions still interact with it, affect concrete conditions, and can become principal if neglected.',
  },
  {
    myth: 'A contradiction means a logical mistake or hypocrisy.',
    reality:
      'In dialectics, a contradiction is not an error in speech; it is a real, material tension between two interdependent opposing forces inside the same system.',
  },
  {
    myth: 'Socialism eliminates all contradictions forever.',
    reality:
      'Contradictions are universal and drive development in every society. Under socialism, contradictions persist, but are mainly non-antagonistic rather than exploitative class warfare.',
  },
  {
    myth: 'All contradictions must be solved through confrontation.',
    reality:
      'Treating non-antagonistic disagreements among allied working people as antagonistic enemies fractures unity and creates needless conflict.',
  },
  {
    myth: 'A contradiction cannot shift or change its character.',
    reality:
      'Under changing material conditions, a secondary contradiction can become the principal one, and a non-antagonistic tension can sharpen into antagonism if mishandled.',
  },
  {
    myth: 'External pressure alone transforms a society or system.',
    reality:
      'External conditions matter, but internal contradictions are the fundamental basis of change; external forces only take effect through the internal contradictions of a society.',
  },
];

export const ContradictionMisconceptions: React.FC = () => {
  return (
    <div className="ct-misconceptions-block" aria-label="Common misconceptions about contradictions">
      <div className="ct-misconceptions-heading">
        <AlertCircle size={15} />
        <span>Common Misconceptions</span>
      </div>
      <div className="ct-misconceptions-grid">
        {MISCONCEPTIONS.map((item) => (
          <div key={item.myth} className="ct-misconception-card">
            <div className="ct-myth-line">
              <span className="ct-myth-tag">Myth</span>
              <span>{item.myth}</span>
            </div>
            <div className="ct-reality-line">
              <span className="ct-reality-tag">Theory</span>
              <span>{item.reality}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ContradictionTypesVisualPuzzle: React.FC = () => {
  const [hoveredKey, setHoveredKey] = useState<Record<string, string | null>>({
    antagonistic: null,
    nonAntagonistic: null,
    principal: null,
    mutual: null,
  });

  const setHover = (card: string, key: string | null) => {
    setHoveredKey((prev) => ({ ...prev, [card]: key }));
  };

  const renderRolloverFooter = (card: string, defaultHint: string) => {
    const activeId = hoveredKey[card];
    const item = activeId ? ROLLOVER_DETAILS[activeId] : null;
    if (!item) {
      return (
        <div className="ct-theory-callout ct-callout-idle">
          <span>{defaultHint}</span>
        </div>
      );
    }
    return (
      <div className="ct-theory-callout ct-callout-active">
        <strong>{item.title}</strong>
        <span>{item.detail}</span>
      </div>
    );
  };

  return (
    <div className="ct-theory-grid" aria-label="Marxist Contradiction Types">
      {/* 1. Antagonistic Contradiction */}
      <article className="ct-theory-card">
        <div className="ct-theory-card-head">
          <span className="ct-motif-badge badge-red">
            <Swords size={13} /> Antagonistic Contradiction
          </span>
          <p className="ct-theory-summary">
            Opposing class interests within the same mode of production whose antagonism is resolved through struggle.
          </p>
        </div>

        <div className="ct-diagram-row ct-theory-diagram">
          <div
            className={`ct-force-box force-red ct-hoverable ${hoveredKey.antagonistic === 'ant-left' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('antagonistic', 'ant-left')}
            onMouseLeave={() => setHover('antagonistic', null)}
            tabIndex={0}
            onFocus={() => setHover('antagonistic', 'ant-left')}
            onBlur={() => setHover('antagonistic', null)}
          >
            <span className="ct-force-role">Pole A</span>
            <strong>Exploiting Class</strong>
          </div>

          <div
            className={`ct-vector-connector clash-red ct-hoverable ${hoveredKey.antagonistic === 'ant-arrow' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('antagonistic', 'ant-arrow')}
            onMouseLeave={() => setHover('antagonistic', null)}
            tabIndex={0}
            onFocus={() => setHover('antagonistic', 'ant-arrow')}
            onBlur={() => setHover('antagonistic', null)}
          >
            <ArrowLeftRight size={18} />
            <span>Class Struggle</span>
          </div>

          <div
            className={`ct-force-box force-people ct-hoverable ${hoveredKey.antagonistic === 'ant-right' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('antagonistic', 'ant-right')}
            onMouseLeave={() => setHover('antagonistic', null)}
            tabIndex={0}
            onFocus={() => setHover('antagonistic', 'ant-right')}
            onBlur={() => setHover('antagonistic', null)}
          >
            <span className="ct-force-role">Pole B</span>
            <strong>Working Class</strong>
          </div>

          <div className="ct-arrow-bridge">
            <ArrowRight size={18} />
          </div>

          <div
            className={`ct-force-box ct-hoverable ${hoveredKey.antagonistic === 'ant-outcome' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('antagonistic', 'ant-outcome')}
            onMouseLeave={() => setHover('antagonistic', null)}
            tabIndex={0}
            onFocus={() => setHover('antagonistic', 'ant-outcome')}
            onBlur={() => setHover('antagonistic', null)}
          >
            <span className="ct-force-role">Resolution</span>
            <strong>New Social Order</strong>
          </div>
        </div>

        {renderRolloverFooter('antagonistic', 'Hover any box or arrow above to inspect how antagonistic contradictions work.')}
      </article>

      {/* 2. Non-Antagonistic Contradiction */}
      <article className="ct-theory-card">
        <div className="ct-theory-card-head">
          <span className="ct-motif-badge badge-gold">
            <Handshake size={13} /> Non-Antagonistic Contradiction
          </span>
          <p className="ct-theory-summary">
            Internal contradictions among allied working people with shared fundamental interests, resolved without class warfare.
          </p>
        </div>

        <div className="ct-diagram-row ct-theory-diagram">
          <div
            className={`ct-force-box force-gold ct-hoverable ${hoveredKey.nonAntagonistic === 'non-left' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('nonAntagonistic', 'non-left')}
            onMouseLeave={() => setHover('nonAntagonistic', null)}
            tabIndex={0}
            onFocus={() => setHover('nonAntagonistic', 'non-left')}
            onBlur={() => setHover('nonAntagonistic', null)}
          >
            <span className="ct-force-role">Side A</span>
            <strong>Allied Group A</strong>
          </div>

          <div
            className={`ct-vector-connector clash-gold ct-hoverable ${hoveredKey.nonAntagonistic === 'non-arrow' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('nonAntagonistic', 'non-arrow')}
            onMouseLeave={() => setHover('nonAntagonistic', null)}
            tabIndex={0}
            onFocus={() => setHover('nonAntagonistic', 'non-arrow')}
            onBlur={() => setHover('nonAntagonistic', null)}
          >
            <ArrowLeftRight size={18} />
            <span>Negotiation</span>
          </div>

          <div
            className={`ct-force-box force-gold ct-hoverable ${hoveredKey.nonAntagonistic === 'non-right' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('nonAntagonistic', 'non-right')}
            onMouseLeave={() => setHover('nonAntagonistic', null)}
            tabIndex={0}
            onFocus={() => setHover('nonAntagonistic', 'non-right')}
            onBlur={() => setHover('nonAntagonistic', null)}
          >
            <span className="ct-force-role">Side B</span>
            <strong>Allied Group B</strong>
          </div>

          <div className="ct-arrow-bridge">
            <ArrowRight size={18} />
          </div>

          <div
            className={`ct-force-box ct-hoverable ${hoveredKey.nonAntagonistic === 'non-outcome' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('nonAntagonistic', 'non-outcome')}
            onMouseLeave={() => setHover('nonAntagonistic', null)}
            tabIndex={0}
            onFocus={() => setHover('nonAntagonistic', 'non-outcome')}
            onBlur={() => setHover('nonAntagonistic', null)}
          >
            <span className="ct-force-role">Resolution</span>
            <strong>Shared Unity</strong>
          </div>
        </div>

        {renderRolloverFooter('nonAntagonistic', 'Hover any box or arrow above to inspect non-antagonistic contradictions.')}
      </article>

      {/* 3. Principal vs Secondary Contradiction */}
      <article className="ct-theory-card">
        <div className="ct-theory-card-head">
          <span className="ct-motif-badge badge-blue">
            <Compass size={13} /> Principal vs Secondary Contradiction
          </span>
          <p className="ct-theory-summary">
            Among many simultaneous contradictions, one principal contradiction plays the decisive role and governs secondary ones.
          </p>
        </div>

        <div className="ct-diagram-row ct-theory-diagram">
          <div
            className={`ct-force-box force-people ct-hoverable ${hoveredKey.principal === 'pri-main' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('principal', 'pri-main')}
            onMouseLeave={() => setHover('principal', null)}
            tabIndex={0}
            onFocus={() => setHover('principal', 'pri-main')}
            onBlur={() => setHover('principal', null)}
          >
            <span className="ct-force-role">Primary Focus</span>
            <strong>Principal Contradiction</strong>
          </div>

          <div
            className={`ct-arrow-bridge ct-hoverable ${hoveredKey.principal === 'pri-arrow' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('principal', 'pri-arrow')}
            onMouseLeave={() => setHover('principal', null)}
            tabIndex={0}
            onFocus={() => setHover('principal', 'pri-arrow')}
            onBlur={() => setHover('principal', null)}
          >
            <ArrowRight size={20} />
            <span>Shapes and Conditions</span>
          </div>

          <div
            className={`ct-force-box ct-hoverable ${hoveredKey.principal === 'pri-sub' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('principal', 'pri-sub')}
            onMouseLeave={() => setHover('principal', null)}
            tabIndex={0}
            onFocus={() => setHover('principal', 'pri-sub')}
            onBlur={() => setHover('principal', null)}
          >
            <span className="ct-force-role">Subordinate</span>
            <strong>Secondary Contradictions</strong>
          </div>
        </div>

        {renderRolloverFooter('principal', 'Hover any element above to see why Marxists distinguish principal from secondary contradictions.')}
      </article>

      {/* 4. Unity and Struggle / Mutual Transformation */}
      <article className="ct-theory-card">
        <div className="ct-theory-card-head">
          <span className="ct-motif-badge badge-orange">
            <RefreshCw size={13} /> Unity and Struggle of Opposites
          </span>
          <p className="ct-theory-summary">
            Every contradiction has a dominant and a subordinate aspect; under changing material conditions, their positions can reverse.
          </p>
        </div>

        <div className="ct-diagram-row ct-theory-diagram">
          <div
            className={`ct-force-box force-red ct-hoverable ${hoveredKey.mutual === 'mut-dom' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('mutual', 'mut-dom')}
            onMouseLeave={() => setHover('mutual', null)}
            tabIndex={0}
            onFocus={() => setHover('mutual', 'mut-dom')}
            onBlur={() => setHover('mutual', null)}
          >
            <span className="ct-force-role">Old Leading Pole</span>
            <strong>Dominant Aspect</strong>
          </div>

          <div
            className={`ct-vector-connector ct-hoverable ${hoveredKey.mutual === 'mut-arrow' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('mutual', 'mut-arrow')}
            onMouseLeave={() => setHover('mutual', null)}
            tabIndex={0}
            onFocus={() => setHover('mutual', 'mut-arrow')}
            onBlur={() => setHover('mutual', null)}
          >
            <ArrowLeftRight size={18} />
            <span>Conditions Shift</span>
          </div>

          <div
            className={`ct-force-box force-people ct-hoverable ${hoveredKey.mutual === 'mut-sub' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('mutual', 'mut-sub')}
            onMouseLeave={() => setHover('mutual', null)}
            tabIndex={0}
            onFocus={() => setHover('mutual', 'mut-sub')}
            onBlur={() => setHover('mutual', null)}
          >
            <span className="ct-force-role">Emerging Pole</span>
            <strong>Rising Aspect</strong>
          </div>

          <div className="ct-arrow-bridge">
            <ArrowRight size={18} />
          </div>

          <div
            className={`ct-force-box ct-hoverable ${hoveredKey.mutual === 'mut-outcome' ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHover('mutual', 'mut-outcome')}
            onMouseLeave={() => setHover('mutual', null)}
            tabIndex={0}
            onFocus={() => setHover('mutual', 'mut-outcome')}
            onBlur={() => setHover('mutual', null)}
          >
            <span className="ct-force-role">Tipping Point</span>
            <strong>Roles Reverse</strong>
          </div>
        </div>

        {renderRolloverFooter('mutual', 'Hover any box or arrow above to explore how opposing aspects transform into each other.')}
      </article>
    </div>
  );
};
