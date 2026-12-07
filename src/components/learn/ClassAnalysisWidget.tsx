import React, { useState, useMemo } from 'react';
import {
  Users,
  RotateCcw,
  Scale,
  ArrowLeft,
  ArrowRight,
  Layers,
} from 'lucide-react';
import {
  RELATION_OPTIONS,
  ROLE_OPTIONS_BY_RELATION,
  CLASS_SUBVERSIONS,
  CLASS_ORDER,
  getAvailableWealthOptions,
  resolveClassSubversion,
  getWealthMismatchNote,
} from '../../data/learn/classAnalysisData';
import type {
  RelationOptionId,
  RoleOptionId,
  WealthOptionId,
  ClassCategoryId,
} from '../../data/learn/classAnalysisData';

export const ClassAnalysisWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'quiz' | 'browse'>('quiz');
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [relation, setRelation] = useState<RelationOptionId | null>(null);
  const [role, setRole] = useState<RoleOptionId | null>(null);
  const [wealth, setWealth] = useState<WealthOptionId | null>(null);
  const [browseClass, setBrowseClass] = useState<ClassCategoryId>('bourgeoisie');
  const [selectedSubId, setSelectedSubId] = useState<string>('monopoly-finance');

  const availableRoles = useMemo(
    () => (relation ? ROLE_OPTIONS_BY_RELATION[relation] : []),
    [relation]
  );

  const availableWealth = useMemo(() => getAvailableWealthOptions(role), [role]);

  const handleSelectRelation = (id: RelationOptionId) => {
    setRelation(id);
    const nextRoles = ROLE_OPTIONS_BY_RELATION[id];
    const autoRole = nextRoles.length === 1 ? nextRoles[0].id : null;
    setRole(autoRole);
    const nextWealth = getAvailableWealthOptions(autoRole);
    setWealth(nextWealth.length === 1 ? nextWealth[0].id : null);
  };

  const handleSelectRole = (id: RoleOptionId) => {
    setRole(id);
    const nextWealth = getAvailableWealthOptions(id);
    if (nextWealth.length === 1) {
      setWealth(nextWealth[0].id);
    } else if (wealth && !nextWealth.some((w) => w.id === wealth)) {
      setWealth(null);
    }
  };

  const handleReset = () => {
    setRelation(null);
    setRole(null);
    setWealth(null);
    setStep(1);
  };

  const result = useMemo(() => {
    if (!relation || !role || !wealth) return null;
    return resolveClassSubversion(relation, role, wealth);
  }, [relation, role, wealth]);

  const wealthNote = useMemo(() => {
    if (!relation || !role || !wealth) return '';
    return getWealthMismatchNote(relation, role, wealth);
  }, [relation, role, wealth]);

  const siblingSubversions = useMemo(() => {
    if (!result) return [];
    return Object.values(CLASS_SUBVERSIONS).filter(
      (sub) => sub.classId === result.classId && sub.id !== result.id
    );
  }, [result]);

  const browseSubversions = useMemo(
    () => Object.values(CLASS_SUBVERSIONS).filter((sub) => sub.classId === browseClass),
    [browseClass]
  );

  const activeBrowseItem =
    CLASS_SUBVERSIONS[selectedSubId] && CLASS_SUBVERSIONS[selectedSubId].classId === browseClass
      ? CLASS_SUBVERSIONS[selectedSubId]
      : browseSubversions[0];

  const canProceed =
    (step === 1 && relation !== null) ||
    (step === 2 && role !== null) ||
    (step === 3 && wealth !== null);

  const handleNext = () => {
    if (!canProceed) return;
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
    else if (step === 3) setStep(4);
  };

  const handleBack = () => {
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
    else if (step === 4) setStep(3);
  };

  return (
    <section className="dm-widget glass-panel" aria-label="Marxist Class Analysis Quiz">
      <div className="ct-main-tabs" role="tablist" aria-label="Class analysis modes">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quiz'}
          className={`ct-main-tab ${activeTab === 'quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('quiz')}
          id="ca-tab-quiz"
        >
          <span>Class Position Quiz</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'browse'}
          className={`ct-main-tab ${activeTab === 'browse' ? 'active' : ''}`}
          onClick={() => setActiveTab('browse')}
          id="ca-tab-browse"
        >
          <span>All Classes and Subversions</span>
        </button>
      </div>

      {activeTab === 'quiz' ? (
        <div className="ca-quiz-container">
          <div className="ca-quiz-intro">
            <p className="ca-intro-text">
              Your class is based on how you earn your living (whether you own a business and hire
              others, work for yourself, or work for an employer) rather than how much money is in
              your bank account.
            </p>
            {step <= 3 && (
              <span className="ca-step-counter">Question {step} of 3</span>
            )}
          </div>

          {step === 1 && (
            <fieldset className="ca-question-fieldset">
              <legend className="ca-question-legend">
                1. How do you mainly make a living?
              </legend>
              <div className="ca-radio-list">
                {RELATION_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={`ca-radio-row ${relation === opt.id ? 'checked' : ''}`}
                    htmlFor={`ca-rel-${opt.id}`}
                  >
                    <input
                      type="radio"
                      name="ca-relation"
                      id={`ca-rel-${opt.id}`}
                      value={opt.id}
                      checked={relation === opt.id}
                      onChange={() => handleSelectRelation(opt.id)}
                      className="ca-radio-input"
                    />
                    <div className="ca-radio-content">
                      <strong>{opt.label}</strong>
                      <span>{opt.description}</span>
                    </div>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset className="ca-question-fieldset">
              <legend className="ca-question-legend">
                2. Which best describes your day-to-day work or business?
              </legend>
              <div className="ca-radio-list">
                {availableRoles.map((opt) => (
                  <label
                    key={opt.id}
                    className={`ca-radio-row ${role === opt.id ? 'checked' : ''}`}
                    htmlFor={`ca-role-${opt.id}`}
                  >
                    <input
                      type="radio"
                      name="ca-role"
                      id={`ca-role-${opt.id}`}
                      value={opt.id}
                      checked={role === opt.id}
                      onChange={() => handleSelectRole(opt.id)}
                      className="ca-radio-input"
                    />
                    <div className="ca-radio-content">
                      <strong>{opt.label}</strong>
                      <span>{opt.description}</span>
                    </div>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <fieldset className="ca-question-fieldset">
              <legend className="ca-question-legend">
                3. How would you describe your personal savings and income?
              </legend>
              <div className="ca-radio-list">
                {availableWealth.map((opt) => (
                  <label
                    key={opt.id}
                    className={`ca-radio-row ${wealth === opt.id ? 'checked' : ''}`}
                    htmlFor={`ca-wealth-${opt.id}`}
                  >
                    <input
                      type="radio"
                      name="ca-wealth"
                      id={`ca-wealth-${opt.id}`}
                      value={opt.id}
                      checked={wealth === opt.id}
                      onChange={() => setWealth(opt.id)}
                      className="ca-radio-input"
                    />
                    <div className="ca-radio-content">
                      <strong>{opt.label}</strong>
                      <span>{opt.description}</span>
                    </div>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 4 && result && (
            <div className={`ca-result-panel class-${result.classId}`} aria-live="polite">
              <div className="ca-result-header">
                <div>
                  <span className={`ca-class-badge badge-${result.classId}`}>
                    <Users size={13} /> {result.className}
                  </span>
                  <h2 className="ca-result-title">{result.name}</h2>
                </div>
              </div>

              <p className="ca-result-summary">{result.summary}</p>

              <div className="ca-wealth-callout">
                <div className="ca-callout-heading">
                  <Scale size={15} />
                  <span>Relation to Production vs. Wealth</span>
                </div>
                <p>{wealthNote}</p>
              </div>

              <div className="ca-result-details-grid">
                <div className="ca-detail-box">
                  <h4>Relation to Production</h4>
                  <p>{result.relationToProduction}</p>
                </div>
                <div className="ca-detail-box">
                  <h4>Material Class Interests</h4>
                  <p>{result.classInterests}</p>
                </div>
                <div className="ca-detail-box">
                  <h4>Historical and Political Tendency</h4>
                  <p>{result.historicalRole}</p>
                </div>
              </div>

              {siblingSubversions.length > 0 && (
                <div className="ca-siblings-block">
                  <h4>Other Subversions Within {result.className}</h4>
                  <div className="ca-siblings-grid">
                    {siblingSubversions.map((sib) => (
                      <div key={sib.id} className="ca-sibling-card">
                        <strong>{sib.name}</strong>
                        <p>{sib.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Wizard Navigation Bar */}
          <div className="ca-wizard-nav">
            <div className="ca-wizard-nav-left">
              {step > 1 && (
                <button
                  type="button"
                  className="ct-reset-btn"
                  onClick={handleBack}
                  id="ca-prev-btn"
                >
                  <ArrowLeft size={14} />
                  <span>Previous</span>
                </button>
              )}
              {(relation || role || wealth) && (
                <button
                  type="button"
                  className="ct-reset-btn"
                  onClick={handleReset}
                  id="ca-reset-btn"
                >
                  <RotateCcw size={14} />
                  <span>{step === 4 ? 'Retake Quiz' : 'Reset'}</span>
                </button>
              )}
            </div>

            {step <= 3 && (
              <button
                type="button"
                className="ca-next-btn"
                onClick={handleNext}
                disabled={!canProceed}
                id="ca-next-btn"
              >
                <span>{step === 3 ? 'Show Result' : 'Next Question'}</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="ca-browse-container">
          <div className="dm-scenario-pills" role="tablist" aria-label="Class categories">
            {CLASS_ORDER.map((cls) => {
              const isActive = browseClass === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setBrowseClass(cls.id);
                    const first = Object.values(CLASS_SUBVERSIONS).find((s) => s.classId === cls.id);
                    if (first) setSelectedSubId(first.id);
                  }}
                  className={`dm-scenario-pill ${isActive ? 'active' : ''}`}
                >
                  <span className="dm-scenario-pill-title">{cls.title}</span>
                </button>
              );
            })}
          </div>

          <p className="ca-browse-tagline">
            {CLASS_ORDER.find((c) => c.id === browseClass)?.tagline}
          </p>

          <div className="ca-browse-sub-pills">
            {browseSubversions.map((sub) => (
              <button
                key={sub.id}
                type="button"
                className={`ca-sub-pill ${activeBrowseItem?.id === sub.id ? 'active' : ''}`}
                onClick={() => setSelectedSubId(sub.id)}
              >
                <Layers size={13} />
                <span>{sub.name}</span>
              </button>
            ))}
          </div>

          {activeBrowseItem && (
            <div className={`ca-result-panel class-${activeBrowseItem.classId}`}>
              <div className="ca-result-header">
                <div>
                  <span className={`ca-class-badge badge-${activeBrowseItem.classId}`}>
                    <Users size={13} /> {activeBrowseItem.className}
                  </span>
                  <h2 className="ca-result-title">{activeBrowseItem.name}</h2>
                </div>
              </div>
              <p className="ca-result-summary">{activeBrowseItem.summary}</p>
              <div className="ca-result-details-grid">
                <div className="ca-detail-box">
                  <h4>Relation to Production</h4>
                  <p>{activeBrowseItem.relationToProduction}</p>
                </div>
                <div className="ca-detail-box">
                  <h4>Material Class Interests</h4>
                  <p>{activeBrowseItem.classInterests}</p>
                </div>
                <div className="ca-detail-box">
                  <h4>Historical and Political Tendency</h4>
                  <p>{activeBrowseItem.historicalRole}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
