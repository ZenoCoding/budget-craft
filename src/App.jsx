import React, { useMemo, useState } from "react";
import {
  baseline,
  clamp,
  computeScenario,
  createDefaultAdjustments,
  presetPackages,
  revenuePrograms,
  spendingPrograms,
} from "./data/budgetModel.js";

const zeroAdjustments = createDefaultAdjustments();

function formatBillions(value, options = {}) {
  const { signed = false, decimals = 0 } = options;
  const sign = signed && value > 0 ? "+" : value < 0 ? "-" : "";
  const abs = Math.abs(value);
  if (abs >= 1000) {
    return `${sign}$${(abs / 1000).toFixed(abs >= 10000 ? 1 : 2)}T`;
  }
  return `${sign}$${abs.toFixed(decimals)}B`;
}

function formatDebt(value) {
  return `$${(value / 1000).toFixed(2)}T`;
}

function formatPercent(value, decimals = 1) {
  return `${(value * 100).toFixed(decimals)}%`;
}

function describeImpact(value) {
  if (Math.abs(value) < 0.5) return "$0B neutral";
  return value > 0 ? `${formatBillions(value)} helps` : `${formatBillions(value)} costs`;
}

function adjustmentLabel(row) {
  if (row.mode === "fixed") return formatBillions(row.adjustment, { signed: true });
  return `${row.adjustment > 0 ? "+" : ""}${row.adjustment}%`;
}

function PixelGlyph({ name, className = "", title }) {
  const common = {
    "aria-hidden": title ? undefined : true,
    role: title ? "img" : undefined,
    className: `pixel-glyph ${className}`.trim(),
    viewBox: "0 0 24 24",
    shapeRendering: "crispEdges",
  };

  return (
    <svg {...common}>
      {title ? <title>{title}</title> : null}
      <GlyphArt name={name} />
    </svg>
  );
}

function GlyphArt({ name }) {
  switch (name) {
    case "vault":
      return (
        <>
          <rect x="3" y="8" width="18" height="12" fill="var(--stone)" />
          <rect x="5" y="6" width="14" height="3" fill="var(--white)" />
          <rect x="7" y="11" width="10" height="7" fill="var(--ink)" />
          <rect x="9" y="13" width="6" height="3" fill="var(--gold)" />
          <rect x="11" y="10" width="2" height="9" fill="var(--gold)" />
        </>
      );
    case "calendar":
      return (
        <>
          <rect x="4" y="5" width="16" height="15" fill="var(--white)" />
          <rect x="4" y="5" width="16" height="5" fill="var(--blue)" />
          <rect x="7" y="3" width="3" height="5" fill="var(--gold)" />
          <rect x="14" y="3" width="3" height="5" fill="var(--gold)" />
          <rect x="7" y="12" width="3" height="3" fill="var(--ink)" />
          <rect x="12" y="12" width="3" height="3" fill="var(--ink)" />
          <rect x="17" y="12" width="2" height="3" fill="var(--ink)" />
          <rect x="7" y="17" width="3" height="2" fill="var(--ink)" />
          <rect x="12" y="17" width="3" height="2" fill="var(--ink)" />
        </>
      );
    case "rank":
      return (
        <>
          <rect x="7" y="4" width="10" height="3" fill="var(--gold)" />
          <rect x="6" y="7" width="12" height="3" fill="var(--gold)" />
          <rect x="8" y="10" width="8" height="3" fill="var(--gold)" />
          <rect x="10" y="13" width="4" height="4" fill="var(--gold)" />
          <rect x="7" y="17" width="10" height="3" fill="var(--white)" />
          <rect x="4" y="7" width="3" height="5" fill="var(--gold)" />
          <rect x="17" y="7" width="3" height="5" fill="var(--gold)" />
        </>
      );
    case "score":
      return (
        <>
          <rect x="7" y="4" width="10" height="3" fill="var(--gold)" />
          <rect x="5" y="7" width="14" height="10" fill="var(--gold)" />
          <rect x="8" y="9" width="8" height="2" fill="var(--white)" />
          <rect x="10" y="12" width="4" height="3" fill="var(--white)" />
          <rect x="8" y="17" width="8" height="3" fill="var(--ink)" />
        </>
      );
    case "spending":
      return (
        <>
          <rect x="4" y="15" width="16" height="4" fill="var(--red)" />
          <rect x="6" y="11" width="12" height="4" fill="var(--gold)" />
          <rect x="8" y="7" width="8" height="4" fill="var(--gold)" />
          <rect x="15" y="4" width="5" height="3" fill="var(--red)" />
          <rect x="19" y="7" width="2" height="6" fill="var(--red)" />
        </>
      );
    case "revenue":
      return (
        <>
          <rect x="5" y="14" width="14" height="5" fill="var(--green-bright)" />
          <rect x="7" y="10" width="10" height="4" fill="var(--gold)" />
          <rect x="10" y="5" width="4" height="5" fill="var(--gold)" />
          <rect x="6" y="5" width="5" height="3" fill="var(--green)" />
          <rect x="13" y="5" width="5" height="3" fill="var(--green)" />
        </>
      );
    case "social-security":
      return (
        <>
          <rect x="7" y="4" width="4" height="4" fill="var(--gold)" />
          <rect x="6" y="9" width="6" height="7" fill="var(--blue)" />
          <rect x="13" y="6" width="6" height="13" fill="var(--white)" />
          <rect x="15" y="9" width="3" height="2" fill="var(--green)" />
          <rect x="15" y="13" width="3" height="2" fill="var(--green)" />
          <rect x="6" y="16" width="11" height="3" fill="var(--ink)" />
        </>
      );
    case "medicare":
      return (
        <>
          <rect x="5" y="5" width="14" height="14" fill="var(--blue)" />
          <rect x="10" y="7" width="4" height="10" fill="var(--white)" />
          <rect x="7" y="10" width="10" height="4" fill="var(--white)" />
          <rect x="4" y="4" width="3" height="3" fill="var(--red)" />
          <rect x="17" y="17" width="3" height="3" fill="var(--red)" />
        </>
      );
    case "health":
      return (
        <>
          <rect x="5" y="8" width="6" height="10" fill="var(--red)" />
          <rect x="11" y="8" width="8" height="10" fill="var(--white)" />
          <rect x="5" y="6" width="14" height="3" fill="var(--ink)" />
          <rect x="8" y="11" width="2" height="2" fill="var(--white)" />
          <rect x="14" y="11" width="3" height="2" fill="var(--green)" />
          <rect x="14" y="15" width="3" height="2" fill="var(--green)" />
        </>
      );
    case "defense":
      return (
        <>
          <rect x="5" y="5" width="14" height="5" fill="var(--blue)" />
          <rect x="6" y="10" width="12" height="5" fill="var(--blue)" />
          <rect x="8" y="15" width="8" height="4" fill="var(--blue)" />
          <rect x="11" y="7" width="2" height="10" fill="var(--gold)" />
          <rect x="8" y="10" width="8" height="2" fill="var(--gold)" />
        </>
      );
    case "domestic":
      return (
        <>
          <rect x="4" y="9" width="16" height="10" fill="var(--white)" />
          <rect x="6" y="6" width="12" height="3" fill="var(--gold)" />
          <rect x="8" y="12" width="2" height="7" fill="var(--blue)" />
          <rect x="12" y="12" width="2" height="7" fill="var(--blue)" />
          <rect x="16" y="12" width="2" height="7" fill="var(--blue)" />
          <rect x="3" y="19" width="18" height="2" fill="var(--ink)" />
        </>
      );
    case "income-security":
      return (
        <>
          <rect x="5" y="13" width="8" height="5" fill="var(--green)" />
          <rect x="13" y="10" width="6" height="8" fill="var(--gold)" />
          <rect x="7" y="7" width="8" height="4" fill="var(--white)" />
          <rect x="9" y="5" width="4" height="2" fill="var(--white)" />
          <rect x="5" y="18" width="14" height="2" fill="var(--ink)" />
        </>
      );
    case "other-mandatory":
      return (
        <>
          <rect x="10" y="4" width="4" height="5" fill="var(--gold)" />
          <rect x="6" y="9" width="12" height="4" fill="var(--gold)" />
          <rect x="8" y="13" width="8" height="6" fill="var(--gold)" />
          <rect x="5" y="15" width="4" height="2" fill="var(--red)" />
          <rect x="15" y="15" width="4" height="2" fill="var(--red)" />
        </>
      );
    case "individual-income":
      return (
        <>
          <rect x="6" y="4" width="12" height="16" fill="var(--white)" />
          <rect x="9" y="7" width="6" height="2" fill="var(--green)" />
          <rect x="8" y="11" width="8" height="2" fill="var(--ink)" />
          <rect x="8" y="15" width="5" height="2" fill="var(--ink)" />
          <rect x="16" y="4" width="2" height="4" fill="var(--gold)" />
        </>
      );
    case "payroll":
      return (
        <>
          <rect x="4" y="7" width="16" height="11" fill="var(--white)" />
          <rect x="6" y="10" width="6" height="2" fill="var(--green)" />
          <rect x="6" y="14" width="10" height="2" fill="var(--ink)" />
          <rect x="15" y="9" width="3" height="3" fill="var(--gold)" />
        </>
      );
    case "corporate":
      return (
        <>
          <rect x="5" y="5" width="14" height="15" fill="var(--stone)" />
          <rect x="8" y="8" width="3" height="3" fill="var(--blue)" />
          <rect x="13" y="8" width="3" height="3" fill="var(--blue)" />
          <rect x="8" y="13" width="3" height="3" fill="var(--blue)" />
          <rect x="13" y="13" width="3" height="7" fill="var(--ink)" />
        </>
      );
    case "tariffs":
      return (
        <>
          <rect x="4" y="13" width="16" height="4" fill="var(--blue)" />
          <rect x="6" y="10" width="4" height="3" fill="var(--gold)" />
          <rect x="11" y="8" width="4" height="5" fill="var(--gold)" />
          <rect x="16" y="11" width="3" height="2" fill="var(--white)" />
          <rect x="5" y="18" width="14" height="2" fill="var(--sky)" />
        </>
      );
    case "excise-estate":
      return (
        <>
          <rect x="7" y="4" width="10" height="4" fill="var(--gold)" />
          <rect x="5" y="8" width="14" height="11" fill="var(--white)" />
          <rect x="8" y="11" width="8" height="2" fill="var(--red)" />
          <rect x="8" y="15" width="5" height="2" fill="var(--green)" />
          <rect x="17" y="16" width="3" height="3" fill="var(--gold)" />
        </>
      );
    case "new-revenue":
      return (
        <>
          <rect x="5" y="9" width="14" height="9" fill="var(--green-bright)" />
          <rect x="10" y="5" width="4" height="17" fill="var(--gold)" />
          <rect x="6" y="11" width="12" height="4" fill="var(--white)" />
          <rect x="8" y="13" width="8" height="2" fill="var(--green)" />
        </>
      );
    case "ledger":
      return (
        <>
          <rect x="5" y="4" width="14" height="16" fill="var(--white)" />
          <rect x="7" y="7" width="10" height="2" fill="var(--green)" />
          <rect x="7" y="11" width="10" height="2" fill="var(--ink)" />
          <rect x="7" y="15" width="7" height="2" fill="var(--ink)" />
        </>
      );
    case "debt":
      return (
        <>
          <rect x="6" y="17" width="12" height="3" fill="var(--red)" />
          <rect x="8" y="13" width="10" height="4" fill="var(--red)" />
          <rect x="10" y="9" width="8" height="4" fill="var(--red)" />
          <rect x="12" y="5" width="6" height="4" fill="var(--red)" />
          <rect x="5" y="5" width="4" height="15" fill="var(--gold)" />
        </>
      );
    case "interest":
      return (
        <>
          <rect x="5" y="15" width="3" height="4" fill="var(--red)" />
          <rect x="10" y="11" width="3" height="8" fill="var(--red)" />
          <rect x="15" y="7" width="3" height="12" fill="var(--red)" />
          <rect x="5" y="5" width="13" height="3" fill="var(--gold)" />
          <rect x="16" y="4" width="3" height="5" fill="var(--gold)" />
        </>
      );
    case "balance":
      return (
        <>
          <rect x="11" y="4" width="2" height="15" fill="var(--gold)" />
          <rect x="6" y="8" width="12" height="2" fill="var(--gold)" />
          <rect x="4" y="14" width="6" height="3" fill="var(--green)" />
          <rect x="14" y="14" width="6" height="3" fill="var(--red)" />
          <rect x="8" y="19" width="8" height="2" fill="var(--ink)" />
        </>
      );
    case "info":
      return (
        <>
          <rect x="5" y="5" width="14" height="14" fill="var(--gold)" />
          <rect x="11" y="8" width="2" height="2" fill="var(--ink)" />
          <rect x="10" y="12" width="4" height="2" fill="var(--ink)" />
          <rect x="11" y="14" width="2" height="3" fill="var(--ink)" />
        </>
      );
    case "reset":
      return (
        <>
          <rect x="6" y="6" width="11" height="3" fill="var(--ink)" />
          <rect x="6" y="9" width="3" height="7" fill="var(--ink)" />
          <rect x="9" y="16" width="9" height="3" fill="var(--ink)" />
          <rect x="15" y="4" width="4" height="7" fill="var(--ink)" />
          <rect x="10" y="10" width="6" height="5" fill="var(--gold)" />
        </>
      );
    case "preset":
      return (
        <>
          <rect x="4" y="6" width="16" height="12" fill="var(--white)" />
          <rect x="7" y="9" width="4" height="4" fill="var(--green)" />
          <rect x="13" y="9" width="4" height="4" fill="var(--red)" />
          <rect x="10" y="14" width="4" height="2" fill="var(--gold)" />
        </>
      );
    default:
      return (
        <>
          <rect x="5" y="5" width="14" height="14" fill="var(--gold)" />
          <rect x="9" y="9" width="6" height="6" fill="var(--ink)" />
        </>
      );
  }
}

function App() {
  const [adjustments, setAdjustments] = useState(zeroAdjustments);
  const [selectedId, setSelectedId] = useState("social-security");
  const scenario = useMemo(() => computeScenario(adjustments), [adjustments]);
  const selected =
    [...scenario.spendingRows, ...scenario.revenueRows].find((row) => row.id === selectedId) ??
    scenario.spendingRows[0];

  function setAdjustment(id, value) {
    const item = [...spendingPrograms, ...revenuePrograms].find((program) => program.id === id);
    if (!item) return;
    setAdjustments((current) => ({
      ...current,
      [id]: clamp(Number(value), item.min, item.max),
    }));
    setSelectedId(id);
  }

  function applyPreset(preset) {
    setAdjustments({ ...zeroAdjustments, ...preset.adjustments });
    setSelectedId(Object.keys(preset.adjustments)[0]);
  }

  function resetAll() {
    setAdjustments(createDefaultAdjustments());
    setSelectedId("social-security");
  }

  const meterValue = clamp((2500 - scenario.annualDeficit) / 5000, 0, 1);
  const debtBlocks = clamp(Math.round((scenario.projectedDebt / 65000) * 24), 1, 24);
  const balanceProgress = clamp(1 - Math.abs(scenario.annualDeficit) / baseline.deficit, 0, 1);
  const debtImprovement = scenario.baselineProjectedDebt - scenario.projectedDebt;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup" aria-label="Budget Craft app title">
          <div className="brand-mark">
            <PixelGlyph name="vault" />
          </div>
          <div>
            <h1>Budget Craft</h1>
            <p>Balance the budget. Watch the debt tower.</p>
          </div>
        </div>
        <div className="top-stats">
          <StatTile icon="calendar" label="FY baseline" value={baseline.fiscalYear} />
          <StatTile icon="rank" label="rank" value={scenario.rank} />
          <StatTile icon="score" label="score" value={scenario.score.toLocaleString()} />
        </div>
      </header>

      <main className="dashboard-grid">
        <BudgetPanel icon="spending" title="Spending" subtitle="Adjust outlays" total={scenario.outlays} tone="green">
          <div className="control-stack">
            {scenario.spendingRows.map((row) => (
              <BudgetSlider
                key={row.id}
                row={row}
                value={adjustments[row.id]}
                onChange={setAdjustment}
                onSelect={setSelectedId}
                selected={selectedId === row.id}
              />
            ))}
          </div>
          <PanelFooter
            icon="spending"
            primary="Editable outlays"
            value={formatBillions(baseline.outlays - baseline.netInterest)}
            secondary="Net interest reacts in the debt panel."
          />
        </BudgetPanel>

        <section className="center-stage">
          <div className="stage-header">
            <div className="title-with-icon">
              <span className="section-icon"><PixelGlyph name="balance" /></span>
              <div>
                <span className="pixel-label">Annual deficit / surplus</span>
                <strong className={scenario.annualDeficit <= 0 ? "good-number" : "bad-number"}>
                  {scenario.annualDeficit <= 0
                    ? `${formatBillions(Math.abs(scenario.annualDeficit))} surplus`
                    : `${formatBillions(scenario.annualDeficit)} deficit`}
                </strong>
              </div>
            </div>
            <button className="pixel-button small" type="button" onClick={resetAll}>
              <PixelGlyph name="reset" />
              Reset
            </button>
          </div>

          <DeficitGauge value={meterValue} deficit={scenario.annualDeficit} />

          <div className="vault-scene">
            <img src="/assets/debt-vault.png" alt="Pixel art treasury vault and debt tower" />
            <div className="debt-readout">
              <div className="mini-title">
                <PixelGlyph name="debt" />
                <span>National debt</span>
              </div>
              <strong>{formatDebt(baseline.totalDebt)}</strong>
              <small>Treasury total public debt outstanding on {baseline.debtDate}</small>
            </div>
            <div className="block-meter" aria-label={`${debtBlocks} projected debt blocks`}>
              {Array.from({ length: 24 }).map((_, index) => (
                <i key={index} className={index < debtBlocks ? "filled" : ""} />
              ))}
            </div>
          </div>

          <div className="progress-quest">
            <div>
              <span className="pixel-label">Progress to balance</span>
              <strong>{Math.round(balanceProgress * 100)}%</strong>
            </div>
            <div className="progress-track" aria-hidden="true">
              <i style={{ width: `${balanceProgress * 100}%` }} />
            </div>
            <div className="quest-line">
              {scenario.annualDeficit <= 0
                ? "The yearly budget is balanced. Debt can finally start shrinking if surpluses hold."
                : `${formatBillions(scenario.annualDeficit)} still has to be borrowed this year.`}
            </div>
          </div>
        </section>

        <BudgetPanel icon="revenue" title="Revenue" subtitle="Adjust receipts" total={scenario.revenues} tone="blue">
          <div className="control-stack">
            {scenario.revenueRows.map((row) => (
              <BudgetSlider
                key={row.id}
                row={row}
                value={adjustments[row.id]}
                onChange={setAdjustment}
                onSelect={setSelectedId}
                selected={selectedId === row.id}
              />
            ))}
          </div>
          <PanelFooter
            icon="revenue"
            primary="Baseline receipts"
            value={formatBillions(baseline.revenues)}
            secondary="New revenue is entered as annual billions."
          />
        </BudgetPanel>

        <section className="ledger-panel">
          <div className="panel-title-row">
            <div className="title-with-icon">
              <span className="section-icon"><PixelGlyph name="ledger" /></span>
              <div>
              <h2>Budget Ledger</h2>
              <p>Every move is scored in annual billions.</p>
              </div>
            </div>
            <div className={scenario.annualImprovement >= 0 ? "summary-chip good" : "summary-chip bad"}>
              {describeImpact(scenario.annualImprovement)} per year
            </div>
          </div>
          <LedgerTable rows={scenario.changes} />
        </section>

        <aside className="museum-panel">
          <div className="panel-title-row compact">
            <div className="title-with-icon">
              <span className="section-icon"><PixelGlyph name="debt" /></span>
              <div>
              <h2>Debt Tower</h2>
              <p>Borrowing creates its own bill.</p>
              </div>
            </div>
          </div>
          <div className="fact-grid">
            <FactStat
              icon="debt"
              label="10-year debt path"
              value={formatDebt(scenario.projectedDebt)}
              note={`${formatBillions(debtImprovement, { signed: true })} versus baseline path`}
              tone={debtImprovement >= 0 ? "good" : "bad"}
            />
            <FactStat
              icon="interest"
              label="Year-10 interest feedback"
              value={formatBillions(scenario.yearTenInterestEffect, { signed: true })}
              note="Lower borrowing trims future interest; higher borrowing compounds it."
              tone={scenario.yearTenInterestEffect >= 0 ? "good" : "bad"}
            />
            <FactStat
              icon="balance"
              label="Primary budget"
              value={
                scenario.primaryDeficit <= 0
                  ? `${formatBillions(Math.abs(scenario.primaryDeficit))} surplus`
                  : `${formatBillions(scenario.primaryDeficit)} deficit`
              }
              note="Before net interest, this shows whether programs and taxes balance."
              tone={scenario.primaryDeficit <= 0 ? "good" : "bad"}
            />
          </div>
          <div className="lesson-box">
            <div className="npc"><PixelGlyph name="info" /></div>
            <p>{selected.lesson}</p>
          </div>
          <PresetShelf presets={presetPackages} onApply={applyPreset} />
        </aside>

        <section className="source-panel">
          <div className="title-with-icon">
            <span className="section-icon"><PixelGlyph name="info" /></span>
            <div>
            <h2>Model Notes</h2>
            <p>
              Simplified simulator using CBO FY2026 totals: $7.4T outlays, $5.6T revenues,
              and a $1.9T deficit. Category buckets are rounded to keep the exhibit playable.
            </p>
            </div>
          </div>
          <div className="source-links">
            {baseline.sources.map((source) => (
              <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                {source.label}
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function StatTile({ icon, label, value }) {
  return (
    <div className="stat-tile">
      <PixelGlyph name={icon} />
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function BudgetPanel({ icon, title, subtitle, total, tone, children }) {
  return (
    <section className={`budget-panel ${tone}`}>
      <div className="budget-panel-head">
        <div className="title-with-icon">
          <span className="section-icon"><PixelGlyph name={icon} /></span>
          <div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
        </div>
        <strong>{formatBillions(total)}</strong>
      </div>
      {children}
    </section>
  );
}

function BudgetSlider({ row, value, onChange, onSelect, selected }) {
  const min = row.min;
  const max = row.max;
  const percent = ((value - min) / (max - min)) * 100;
  const impactClass = row.budgetImpact >= 0 ? "good-number" : "bad-number";

  return (
    <article className={`slider-row ${selected ? "selected" : ""}`} onFocus={() => onSelect(row.id)}>
      <button className="row-select" type="button" onClick={() => onSelect(row.id)}>
        <span className="pixel-icon">
          <PixelGlyph name={row.icon} />
        </span>
        <span>
          <strong>{row.name}</strong>
          <small>
            {formatBillions(row.newLevel)} now, {adjustmentLabel(row)}
          </small>
        </span>
      </button>
      <div className="slider-tools">
        <button
          className="square-button"
          type="button"
          onClick={() => onChange(row.id, value - row.step)}
          aria-label={`Decrease ${row.name}`}
        >
          -
        </button>
        <input
          className="pixel-range"
          type="range"
          min={min}
          max={max}
          step={row.step}
          value={value}
          onChange={(event) => onChange(row.id, event.target.value)}
          style={{ "--range-position": `${percent}%` }}
          aria-label={row.name}
        />
        <button
          className="square-button"
          type="button"
          onClick={() => onChange(row.id, value + row.step)}
          aria-label={`Increase ${row.name}`}
        >
          +
        </button>
      </div>
      <div className="impact-line">
        <span className={impactClass}>{describeImpact(row.budgetImpact)}</span>
        <span>{row.type === "spending" ? "outlays" : "receipts"}</span>
      </div>
    </article>
  );
}

function PanelFooter({ icon, primary, value, secondary }) {
  return (
    <div className="panel-footer">
      <PixelGlyph name={icon} />
      <div>
        <span>{primary}</span>
        <strong>{value}</strong>
        <small>{secondary}</small>
      </div>
    </div>
  );
}

function DeficitGauge({ value, deficit }) {
  return (
    <div className="gauge-box">
      <div className="gauge-labels">
        <span>$2.5T deficit</span>
        <span>balanced</span>
        <span>$2.5T surplus</span>
      </div>
      <div className="gauge-track">
        <span className="red-zone" />
        <span className="yellow-zone" />
        <span className="green-zone" />
        <i className="gauge-needle" style={{ left: `${value * 100}%` }} />
      </div>
      <div className="gauge-callout">
        {deficit <= 0
          ? `${formatBillions(Math.abs(deficit))} breathing room`
          : `${formatBillions(deficit)} gap`}
      </div>
    </div>
  );
}

function LedgerTable({ rows }) {
  if (!rows.length) {
    return (
      <div className="empty-ledger">
        <strong>No changes yet.</strong>
        <span>Move a slider to start scoring policy costs.</span>
      </div>
    );
  }

  return (
    <div className="ledger-scroll">
      <table>
        <thead>
          <tr>
            <th>Move</th>
            <th>Category</th>
            <th>New level</th>
            <th>Annual impact</th>
            <th>Rough 10-year impact</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{adjustmentLabel(row)}</td>
              <td>
                <span className="ledger-category">
                  <PixelGlyph name={row.icon} />
                  {row.name}
                </span>
              </td>
              <td>{formatBillions(row.newLevel)}</td>
              <td className={row.budgetImpact >= 0 ? "good-number" : "bad-number"}>
                {formatBillions(row.budgetImpact, { signed: true })}
              </td>
              <td className={row.budgetImpact >= 0 ? "good-number" : "bad-number"}>
                {formatBillions(row.budgetImpact * 10, { signed: true })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FactStat({ icon, label, value, note, tone }) {
  return (
    <div className={`fact-stat ${tone}`}>
      <PixelGlyph name={icon} />
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{note}</small>
      </div>
    </div>
  );
}

function PresetShelf({ presets, onApply }) {
  return (
    <div className="preset-shelf">
      <div className="mini-title">
        <PixelGlyph name="preset" />
        <span className="pixel-label">Quest presets</span>
      </div>
      {presets.map((preset) => (
        <button key={preset.id} className="preset-button" type="button" onClick={() => onApply(preset)}>
          <PixelGlyph name="preset" />
          <span>
            <strong>{preset.name}</strong>
            <small>{preset.description}</small>
          </span>
        </button>
      ))}
    </div>
  );
}

export default App;
