'use client';
import { useState } from 'react';
import { trackCalculatorEngagement } from '@/lib/analytics';
import { planCapacity } from '@/lib/studio-capacity';
import styles from './studio-capacity-planner.module.css';
const initial = [
  { name: 'Photography', available: '48', carryover: '6', minutesPerJob: '75' },
  { name: 'Editing', available: '24', carryover: '4', minutesPerJob: '60' },
  { name: 'Quality review', available: '12', carryover: '2', minutesPerJob: '15' },
];
const number = (s: string) => s.trim() === '' ? NaN : Number(s);
const hours = (v: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(v);
export default function StudioCapacityPlanner() {
  const [requested, setRequested] = useState('30');
  const [stages, setStages] = useState(initial);
  const calculate = (nextStages: typeof stages, nextRequested: string) => planCapacity(nextStages.map(s => ({ name: s.name, available: number(s.available), carryover: number(s.carryover), minutesPerJob: number(s.minutesPerJob) })), number(nextRequested));
  const plan = calculate(stages, requested);
  function updateRequested(value: string) {
    setRequested(value);
    if (number(value) !== number(requested) && calculate(stages, value)) trackCalculatorEngagement('capacity');
  }
  function update(i: number, field: 'available' | 'carryover' | 'minutesPerJob', value: string) {
    const next = stages.map((s, j) => j === i ? { ...s, [field]: value } : s);
    setStages(next);
    if (number(value) !== number(stages[i][field]) && calculate(next, requested)) trackCalculatorEngagement('capacity');
  }
  return <section className={styles.planner} aria-labelledby="planner-heading">
    <h2 id="planner-heading">Plan next week&apos;s work</h2>
    <p>Replace the fictional example with your own totals. All calculations run in your browser; the calculator does not submit or store input values.</p>
    <label className={styles.requested}>New jobs requested<input type="number" min="0" max="100000" step="1" value={requested} onChange={e => updateRequested(e.target.value)} /></label>
    <div className={styles.stages}>{stages.map((s, i) => <fieldset key={s.name}><legend>{s.name}</legend>
      <label>Available productive hours<input type="number" min="0" max="100000" step="any" value={s.available} onChange={e => update(i, 'available', e.target.value)} /></label>
      <label>Committed or carryover hours<input type="number" min="0" max="100000" step="any" value={s.carryover} onChange={e => update(i, 'carryover', e.target.value)} /></label>
      <label>Average minutes per new job<input type="number" min="0.01" max="100000" step="any" value={s.minutesPerJob} onChange={e => update(i, 'minutesPerJob', e.target.value)} /></label>
    </fieldset>)}</div>
    <button type="button" className={styles.reset} onClick={() => { setRequested('30'); setStages(initial); }}>Reset example</button>
    <div aria-live="polite" className={styles.results}>
      {!plan ? <p role="alert">Enter valid non-negative hours, positive minutes per job and a whole number of requested jobs.</p> : <>
        <div className={styles.metrics}><div><span>Maximum additional jobs</span><strong>{plan.capacity}</strong></div><div><span>Can admit</span><strong>{plan.admitted}</strong></div><div><span>Need capacity or deferral</span><strong>{plan.deferred}</strong></div></div>
        <p><strong>Limiting stage:</strong> {plan.bottlenecks.join(', ')}.</p>
        {plan.rows.map(s => <div className={styles.stageResult} key={s.name}><div><strong>{s.name}</strong><span>{hours(s.required)}h needed / {hours(s.available)}h available</span></div>
          <div className={styles.track} aria-hidden="true"><span className={s.required > s.available ? styles.over : styles.within} style={{ width: Math.min(100, s.available === 0 ? (s.required > 0 ? 100 : 0) : s.required / s.available * 100) + '%' }} /></div>
          <small>{s.capacity} new jobs possible after commitments. {s.carryoverShortfall > 0 ? hours(s.carryoverShortfall) + 'h of existing work already exceeds capacity.' : ''}</small></div>)}
      </>}
    </div>
  </section>;
}
