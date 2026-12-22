export const studioCalculators = [
  { kind: 'profit', path: '/resources/photography-job-profit-calculator', title: 'Real Estate Photography Job Profit Calculator', description: 'Estimate per-job contribution, allocated overhead and operating profit using your own revenue and studio costs.' },
  { kind: 'pricing', path: '/resources/photography-software-pricing-calculator', title: 'Real Estate Photography Software Pricing Calculator', description: 'Compare two software quotes using monthly volume, subscription fees and per-job charges. Calculate the break-even point.' },
] as const;
export type CalculatorKind = typeof studioCalculators[number]['kind'];
const valid = (values: number[]) => values.every(v => Number.isFinite(v) && v >= 0 && v <= 1000000);
export function jobProfit(revenue: number, capture: number, editing: number, travel: number, other: number, overhead: number, jobs: number) {
  if (!valid([revenue,capture,editing,travel,other,overhead,jobs]) || jobs < 1 || !Number.isInteger(jobs)) return null;
  const direct = capture + editing + travel + other;
  const contribution = revenue - direct;
  const allocation = overhead / jobs;
  const profit = contribution - allocation;
  return { direct, contribution, allocation, profit, margin: revenue > 0 ? profit / revenue * 100 : null, monthly: contribution * jobs - overhead };
}
export function comparePricing(jobs: number, fixedA: number, unitA: number, fixedB: number, unitB: number) {
  if (!valid([jobs,fixedA,unitA,fixedB,unitB]) || !Number.isInteger(jobs)) return null;
  const a = fixedA + jobs * unitA;
  const b = fixedB + jobs * unitB;
  const crossing = unitA === unitB ? null : (fixedB - fixedA) / (unitA - unitB);
  return { a,b,savings:Math.abs(a-b), cheaper:Math.abs(a-b)<0.000001?'Tie':a<b?'A':'B', crossing:crossing !== null && crossing >= 0 ? crossing : null, identical:fixedA===fixedB&&unitA===unitB };
}
