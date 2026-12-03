import React, { useState } from 'react';
import { CURRENCY_OPTIONS, SURPLUS_VALUE_PRESETS } from '../../data/learn/surplusValueData';

type SvFocusKey = 'totalValue' | 'exploitation' | 'profitRate' | null;

export const SurplusValueWidget: React.FC = () => {
  const initial = SURPLUS_VALUE_PRESETS[0];
  const [activePresetId, setActivePresetId] = useState<string>(initial.id);
  const [currency, setCurrency] = useState<string>(CURRENCY_OPTIONS[0].symbol);
  const [hours, setHours] = useState<number>(initial.hours);
  const [hourlyWage, setHourlyWage] = useState<number>(initial.hourlyWage);
  const [valuePerHour, setValuePerHour] = useState<number>(initial.valuePerHour);
  const [constantCapital, setConstantCapital] = useState<number>(initial.constantCapital);
  const [focusedCard, setFocusedCard] = useState<SvFocusKey>(null);

  const applyPreset = (id: string) => {
    const preset = SURPLUS_VALUE_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setActivePresetId(preset.id);
    setHours(preset.hours);
    setHourlyWage(preset.hourlyWage);
    setValuePerHour(preset.valuePerHour);
    setConstantCapital(preset.constantCapital);
  };

  const handleNumberChange = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    raw: string,
    min = 0
  ) => {
    setActivePresetId('');
    const parsed = Number(raw);
    setter(Number.isFinite(parsed) ? Math.max(min, parsed) : min);
  };

  const safeHours = Math.max(0, hours);
  const safeWage = Math.max(0, hourlyWage);
  const safeValuePerHour = Math.max(0, valuePerHour);
  const safeC = Math.max(0, constantCapital);

  const variableCapital = safeHours * safeWage; // v
  const newValue = safeHours * safeValuePerHour; // v + s
  const surplusValue = Math.max(0, newValue - variableCapital); // s
  const totalProductValue = safeC + variableCapital + surplusValue; // c + v + s

  const paidHours =
    safeValuePerHour > 0 ? Math.min(safeHours, variableCapital / safeValuePerHour) : 0;
  const unpaidHours = Math.max(0, safeHours - paidHours);

  const paidPercent = safeHours > 0 ? (paidHours / safeHours) * 100 : 0;
  const unpaidPercent = Math.max(0, 100 - paidPercent);

  const exploitationRate = variableCapital > 0 ? (surplusValue / variableCapital) * 100 : 0;
  const totalInvested = safeC + variableCapital;
  const profitRate = totalInvested > 0 ? (surplusValue / totalInvested) * 100 : 0;

  return (
    <section className="dm-widget glass-panel" aria-label="Surplus Value and Capital Calculator">
      {/* Compact 3-Card Guide */}
      <div className="dm-guide-strip" aria-label="Core capital concepts">
        <div className="dm-guide-step">
          <span className="dm-guide-num">c</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Constant Capital (Tools and Goods)</strong>
            <span className="dm-guide-text">
              Machines, rent, and supplies only pass existing value into the product.
            </span>
          </div>
        </div>
        <div className="dm-guide-step">
          <span className="dm-guide-num">v</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Variable Capital (Wages)</strong>
            <span className="dm-guide-text">
              Money spent on workers, the only input that creates brand-new value.
            </span>
          </div>
        </div>
        <div className="dm-guide-step">
          <span className="dm-guide-num">s</span>
          <div className="dm-guide-body">
            <strong className="dm-guide-title">Surplus Value (Unpaid Labor)</strong>
            <span className="dm-guide-text">
              Extra value workers create beyond their wages, kept by the owner as profit.
            </span>
          </div>
        </div>
      </div>

      {/* Preset Selector & Currency Picker */}
      <div className="sv-controls-top">
        <div className="dm-scenario-bar sv-preset-bar">
          <span className="dm-scenario-label">Load an example:</span>
          <div className="dm-scenario-pills" role="tablist" aria-label="Job examples">
            {SURPLUS_VALUE_PRESETS.map((preset) => {
              const isActive = preset.id === activePresetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => applyPreset(preset.id)}
                  className={`dm-scenario-pill ${isActive ? 'active' : ''}`}
                >
                  <span className="dm-scenario-pill-title">{preset.label}</span>
                  <span className="dm-scenario-pill-era">{preset.role}</span>
                </button>
              );
            })}
          </div>
        </div>

        <label className="sv-currency-picker">
          <span className="dm-scenario-label">Currency:</span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="sv-currency-select"
            aria-label="Select currency"
          >
            {CURRENCY_OPTIONS.map((opt) => (
              <option key={opt.symbol} value={opt.symbol}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Main Calculator Frame */}
      <div className="dm-chart-frame">
        <div className="dm-chart-header">
          <h2 className="dm-chart-title">Capital and Surplus Value Calculator</h2>
          <p className="dm-chart-subtitle">
            Enter shift numbers to see how much of the workday pays your wage vs. creates profit.{' '}
            <span className="dm-hover-hint">(Hover or tap result cards for formulas)</span>
          </p>
        </div>

        {/* Inputs Grid */}
        <div className="sv-inputs-grid">
          <label className="sv-input-card">
            <span className="sv-input-label">Shift Length (Hours)</span>
            <input
              type="number"
              min={1}
              max={24}
              step={0.5}
              value={hours}
              onChange={(e) => handleNumberChange(setHours, e.target.value, 0)}
              className="sv-number-input"
            />
          </label>

          <label className="sv-input-card">
            <span className="sv-input-label">Hourly Wage ({currency}/hr)</span>
            <input
              type="number"
              min={0}
              step={1}
              value={hourlyWage}
              onChange={(e) => handleNumberChange(setHourlyWage, e.target.value, 0)}
              className="sv-number-input"
            />
          </label>

          <label className="sv-input-card">
            <span className="sv-input-label">Value Created ({currency}/hr)</span>
            <input
              type="number"
              min={0}
              step={1}
              value={valuePerHour}
              onChange={(e) => handleNumberChange(setValuePerHour, e.target.value, 0)}
              className="sv-number-input"
            />
          </label>

          <label className="sv-input-card">
            <span className="sv-input-label">Materials and Rent, c ({currency})</span>
            <input
              type="number"
              min={0}
              step={5}
              value={constantCapital}
              onChange={(e) => handleNumberChange(setConstantCapital, e.target.value, 0)}
              className="sv-number-input"
            />
          </label>
        </div>

        {/* Working Day Split Bar */}
        <div className="sv-split-box">
          <div className="sv-split-header">
            <span className="sv-split-paid">
              Necessary Labor (Paid): <strong>{paidHours.toFixed(1)} hrs</strong> ({currency}
              {variableCapital.toFixed(0)} wage, v)
            </span>
            <span className="sv-split-unpaid">
              Surplus Labor (Unpaid): <strong>{unpaidHours.toFixed(1)} hrs</strong> ({currency}
              {surplusValue.toFixed(0)} profit, s)
            </span>
          </div>
          <div className="sv-split-bar" role="img" aria-label="Working day split bar">
            <div className="sv-bar-paid" style={{ width: `${paidPercent}%` }}>
              {paidPercent >= 18 ? `${paidPercent.toFixed(0)}% Paid` : ''}
            </div>
            <div className="sv-bar-unpaid" style={{ width: `${unpaidPercent}%` }}>
              {unpaidPercent >= 18 ? `${unpaidPercent.toFixed(0)}% Unpaid` : ''}
            </div>
          </div>
        </div>

        {/* Marx's Key Outputs */}
        <div className="sv-results-grid">
          <button
            type="button"
            onClick={() => setFocusedCard(focusedCard === 'totalValue' ? null : 'totalValue')}
            className={`dm-node sv-result-card ${
              focusedCard === 'totalValue' ? 'is-focused' : ''
            }`}
          >
            <span className="dm-node-tag">Total Value (c + v + s)</span>
            <strong className="sv-result-number">
              {currency}
              {totalProductValue.toFixed(0)}
            </strong>
            <span className="dm-node-detail">
              {currency}
              {safeC.toFixed(0)} materials (c) + {currency}
              {variableCapital.toFixed(0)} wages (v) + {currency}
              {surplusValue.toFixed(0)} surplus (s).
            </span>
          </button>

          <button
            type="button"
            onClick={() => setFocusedCard(focusedCard === 'exploitation' ? null : 'exploitation')}
            className={`dm-node sv-result-card sv-result-accent ${
              focusedCard === 'exploitation' ? 'is-focused' : ''
            }`}
          >
            <span className="dm-node-tag">Rate of Exploitation (s / v)</span>
            <strong className="sv-result-number">{exploitationRate.toFixed(0)}%</strong>
            <span className="dm-node-detail">
              Unpaid surplus ({currency}
              {surplusValue.toFixed(0)}) divided by wages ({currency}
              {variableCapital.toFixed(0)}). Shows how much extra value is extracted per wage
              unit.
            </span>
          </button>

          <button
            type="button"
            onClick={() => setFocusedCard(focusedCard === 'profitRate' ? null : 'profitRate')}
            className={`dm-node sv-result-card ${
              focusedCard === 'profitRate' ? 'is-focused' : ''
            }`}
          >
            <span className="dm-node-tag">Rate of Profit (s / (c + v))</span>
            <strong className="sv-result-number">{profitRate.toFixed(1)}%</strong>
            <span className="dm-node-detail">
              Surplus ({currency}
              {surplusValue.toFixed(0)}) divided by total owner spending ({currency}
              {totalInvested.toFixed(0)} for materials plus wages).
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
