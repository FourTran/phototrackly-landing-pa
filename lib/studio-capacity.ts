export const CAPACITY_PLANNER_PATH = '/resources/weekly-studio-capacity-planner';
export const CAPACITY_PLANNER_TITLE = 'Weekly Studio Capacity Planner';
export const CAPACITY_PLANNER_DESCRIPTION = 'Free real estate photography capacity calculator for capture, editing and quality review. Estimate weekly jobs, carryover and production bottlenecks.';
export type Stage = { name: string; available: number; carryover: number; minutesPerJob: number };
export function planCapacity(stages: readonly Stage[], requested: number) {
  const valid = Number.isInteger(requested) && requested >= 0 && requested <= 100000 &&
    stages.length === 3 && stages.every(s => [s.available, s.carryover, s.minutesPerJob].every(v => Number.isFinite(v) && v >= 0 && v <= 100000) && s.minutesPerJob > 0);
  if (!valid) return null;
  const rows = stages.map(s => {
    const remaining = Math.max(0, s.available - s.carryover);
    return { ...s, remaining, required: s.carryover + requested * s.minutesPerJob / 60,
      capacity: Math.floor(remaining * 60 / s.minutesPerJob + 1e-9),
      carryoverShortfall: Math.max(0, s.carryover - s.available) };
  });
  const capacity = Math.min(...rows.map(s => s.capacity));
  const bottlenecks = rows.filter(s => s.capacity === capacity).map(s => s.name);
  return { rows, capacity, bottlenecks, admitted: Math.min(requested, capacity), deferred: Math.max(0, requested - capacity) };
}
