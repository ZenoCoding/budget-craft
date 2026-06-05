export const baseline = {
  fiscalYear: 2026,
  outlays: 7400,
  revenues: 5600,
  deficit: 1900,
  gdp: 31760,
  netInterest: 1050,
  averageInterestRate: 0.034,
  debtDate: "2026-05-06",
  debtHeldByPublic: 31263.384,
  totalDebt: 38918.838,
  sources: [
    {
      label: "CBO Budget and Economic Outlook, 2026 to 2036",
      url: "https://www.cbo.gov/publication/61882",
    },
    {
      label: "Treasury Fiscal Data Debt to the Penny, 2026-05-06",
      url: "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?page%5Bsize%5D=1&sort=-record_date",
    },
  ],
};

export const spendingPrograms = [
  {
    id: "social-security",
    name: "Social Security",
    shortName: "Social Security",
    icon: "social-security",
    baseline: 1650,
    min: -20,
    max: 15,
    step: 1,
    group: "mandatory",
    lesson: "Big, automatic, and politically sensitive because it pays retirement and disability benefits.",
  },
  {
    id: "medicare",
    name: "Medicare",
    shortName: "Medicare",
    icon: "medicare",
    baseline: 1050,
    min: -25,
    max: 20,
    step: 1,
    group: "mandatory",
    lesson: "Health costs rise as the population ages, so small percentage changes move large dollars.",
  },
  {
    id: "health",
    name: "Medicaid + ACA",
    shortName: "Health",
    icon: "health",
    baseline: 790,
    min: -35,
    max: 25,
    step: 1,
    group: "mandatory",
    lesson: "These programs affect low-income households, children, people with disabilities, and insurance subsidies.",
  },
  {
    id: "defense",
    name: "National Defense",
    shortName: "Defense",
    icon: "defense",
    baseline: 930,
    min: -35,
    max: 35,
    step: 1,
    group: "discretionary",
    lesson: "Large enough to matter, but still much smaller than all health and retirement commitments together.",
  },
  {
    id: "domestic",
    name: "Domestic Agencies",
    shortName: "Domestic",
    icon: "domestic",
    baseline: 860,
    min: -40,
    max: 40,
    step: 1,
    group: "discretionary",
    lesson: "Education, science, courts, housing, transportation, environment, and many day-to-day services live here.",
  },
  {
    id: "income-security",
    name: "Income Security",
    shortName: "Safety Net",
    icon: "income-security",
    baseline: 520,
    min: -35,
    max: 25,
    step: 1,
    group: "mandatory",
    lesson: "Includes food, unemployment, family support, and other programs that often rise in downturns.",
  },
  {
    id: "other-mandatory",
    name: "Veterans + Other",
    shortName: "Other",
    icon: "other-mandatory",
    baseline: 550,
    min: -35,
    max: 25,
    step: 1,
    group: "mandatory",
    lesson: "Veterans' benefits, federal retirement, farm programs, deposit insurance, and smaller mandatory accounts.",
  },
];

export const revenuePrograms = [
  {
    id: "individual-income",
    name: "Individual Income Tax",
    shortName: "Income Tax",
    icon: "individual-income",
    baseline: 2750,
    min: -20,
    max: 30,
    step: 1,
    mode: "percent",
    lesson: "The largest revenue source; broad changes raise lots of money but touch many households.",
  },
  {
    id: "payroll",
    name: "Payroll Taxes",
    shortName: "Payroll",
    icon: "payroll",
    baseline: 1760,
    min: -15,
    max: 25,
    step: 1,
    mode: "percent",
    lesson: "Funds Social Security and Medicare; the base is wages, so caps and rates matter.",
  },
  {
    id: "corporate",
    name: "Corporate Income Tax",
    shortName: "Corporate",
    icon: "corporate",
    baseline: 610,
    min: -35,
    max: 60,
    step: 1,
    mode: "percent",
    lesson: "A smaller base than individual and payroll taxes, so very large rate changes are needed for big totals.",
  },
  {
    id: "tariffs",
    name: "Tariffs + Customs",
    shortName: "Tariffs",
    icon: "tariffs",
    baseline: 260,
    min: -80,
    max: 120,
    step: 5,
    mode: "percent",
    lesson: "Can raise revenue, but may also raise consumer prices and change trade behavior.",
  },
  {
    id: "excise-estate",
    name: "Excise + Estate",
    shortName: "Excise",
    icon: "excise-estate",
    baseline: 160,
    min: -50,
    max: 100,
    step: 5,
    mode: "percent",
    lesson: "Fuel, tobacco, alcohol, airline, estate, and gift taxes are targeted but comparatively small.",
  },
  {
    id: "new-revenue",
    name: "New Broad Revenue",
    shortName: "New Tax",
    icon: "new-revenue",
    baseline: 0,
    min: 0,
    max: 700,
    step: 25,
    mode: "fixed",
    lesson: "Represents a new broad-based tax, fee, or compliance package scored in annual billions.",
  },
];

export const presetPackages = [
  {
    id: "balanced-mix",
    name: "Balanced Mix",
    description: "Cuts plus broad revenue. Hard, but near the target.",
    adjustments: {
      "social-security": -8,
      medicare: -12,
      health: -14,
      defense: -12,
      domestic: -15,
      "income-security": -10,
      "other-mandatory": -12,
      "individual-income": 12,
      payroll: 7,
      corporate: 25,
      tariffs: 30,
      "excise-estate": 50,
      "new-revenue": 450,
    },
  },
  {
    id: "spending-hawk",
    name: "Spending Hawk",
    description: "Leans on cuts. Notice how much is needed.",
    adjustments: {
      "social-security": -12,
      medicare: -18,
      health: -24,
      defense: -25,
      domestic: -30,
      "income-security": -20,
      "other-mandatory": -22,
      "individual-income": 0,
      payroll: 0,
      corporate: 0,
      tariffs: 0,
      "excise-estate": 0,
      "new-revenue": 0,
    },
  },
  {
    id: "revenue-builder",
    name: "Revenue Builder",
    description: "Mostly revenue. The base matters.",
    adjustments: {
      "social-security": 0,
      medicare: 0,
      health: -5,
      defense: -5,
      domestic: -5,
      "income-security": -5,
      "other-mandatory": -5,
      "individual-income": 20,
      payroll: 12,
      corporate: 40,
      tariffs: 45,
      "excise-estate": 80,
      "new-revenue": 500,
    },
  },
];

export function createDefaultAdjustments() {
  return [...spendingPrograms, ...revenuePrograms].reduce((acc, item) => {
    acc[item.id] = 0;
    return acc;
  }, {});
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function computeScenario(adjustments) {
  const spendingRows = spendingPrograms.map((program) => {
    const percent = adjustments[program.id] ?? 0;
    const delta = program.baseline * (percent / 100);
    return {
      ...program,
      adjustment: percent,
      delta,
      newLevel: program.baseline + delta,
      budgetImpact: -delta,
      type: "spending",
    };
  });

  const revenueRows = revenuePrograms.map((program) => {
    const adjustment = adjustments[program.id] ?? 0;
    const delta =
      program.mode === "fixed" ? adjustment : program.baseline * (adjustment / 100);
    return {
      ...program,
      adjustment,
      delta,
      newLevel: program.baseline + delta,
      budgetImpact: delta,
      type: "revenue",
    };
  });

  const spendingDelta = spendingRows.reduce((sum, row) => sum + row.delta, 0);
  const revenueDelta = revenueRows.reduce((sum, row) => sum + row.delta, 0);
  const annualDeficit = baseline.deficit + spendingDelta - revenueDelta;
  const annualImprovement = baseline.deficit - annualDeficit;
  const outlays = baseline.outlays + spendingDelta;
  const revenues = baseline.revenues + revenueDelta;
  const primaryDeficit = annualDeficit - baseline.netInterest;
  const tenYearInterestEffect = annualImprovement * baseline.averageInterestRate * 45;
  const yearTenInterestEffect = annualImprovement * baseline.averageInterestRate * 10;
  const debtChangeTenYear = annualDeficit * 10 + Math.max(annualDeficit, 0) * baseline.averageInterestRate * 45;
  const baselineDebtChangeTenYear =
    baseline.deficit * 10 + baseline.deficit * baseline.averageInterestRate * 45;
  const projectedDebt = baseline.totalDebt + debtChangeTenYear;
  const baselineProjectedDebt = baseline.totalDebt + baselineDebtChangeTenYear;
  const difficulty = [...spendingRows, ...revenueRows].reduce((sum, row) => {
    const denominator = row.mode === "fixed" ? row.max || 1 : Math.max(Math.abs(row.max), Math.abs(row.min));
    const weight = row.baseline ? row.baseline / baseline.outlays : 0.04;
    return sum + Math.abs(row.adjustment / denominator) * weight * 100;
  }, 0);

  const changes = [...spendingRows, ...revenueRows]
    .filter((row) => Math.abs(row.adjustment) > 0.001)
    .sort((a, b) => Math.abs(b.budgetImpact) - Math.abs(a.budgetImpact));

  const balanceGap = Math.abs(annualDeficit);
  const rank =
    annualDeficit <= -100
      ? "Surplus Smith"
      : balanceGap <= 50
        ? "Budget Master"
        : balanceGap <= 250
          ? "Deficit Tamer"
          : annualDeficit < baseline.deficit
            ? "Fiscal Apprentice"
            : "Debt Builder";

  const score = Math.max(
    0,
    Math.round(10000 - balanceGap * 2.2 - difficulty * 45 + Math.max(annualImprovement, 0) * 0.65),
  );

  return {
    spendingRows,
    revenueRows,
    changes,
    spendingDelta,
    revenueDelta,
    outlays,
    revenues,
    annualDeficit,
    annualImprovement,
    primaryDeficit,
    tenYearInterestEffect,
    yearTenInterestEffect,
    debtChangeTenYear,
    baselineDebtChangeTenYear,
    projectedDebt,
    baselineProjectedDebt,
    difficulty,
    rank,
    score,
    deficitShareOfGdp: annualDeficit / baseline.gdp,
    revenueShareOfGdp: revenues / baseline.gdp,
    outlayShareOfGdp: outlays / baseline.gdp,
  };
}
