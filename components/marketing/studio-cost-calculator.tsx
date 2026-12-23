'use client';
import { useState } from 'react';
import { trackCalculatorEngagement } from '@/lib/analytics';
import { jobProfit, comparePricing, type CalculatorKind } from '@/lib/studio-calculators';
import styles from './studio-capacity-planner.module.css';
const profitFields = [['Revenue per completed job','450'],['Capture labor per job','120'],['Editing and review per job','80'],['Travel per job','30'],['Other direct costs per job','20'],['Monthly fixed overhead','3000'],['Completed jobs per month','60']] as const;
const pricingFields = [['Billable jobs per month','30'],['Plan A monthly base fee','0'],['Plan A fee per billable job','6'],['Plan B monthly base fee','120'],['Plan B fee per billable job','2']] as const;
export default function StudioCostCalculator({kind}:{kind:CalculatorKind}) {
  const fields = kind==='profit'?profitFields:pricingFields;
  const [values,setValues]=useState<string[]>(fields.map(f=>f[1]));
  const [currency,setCurrency]=useState<'USD'|'AUD'>('USD');
  const numeric=(v:string)=>v.trim()===''?NaN:Number(v);
  const nums=values.map(numeric);
  const profit=kind==='profit'?jobProfit(nums[0],nums[1],nums[2],nums[3],nums[4],nums[5],nums[6]):null;
  const price=kind==='pricing'?comparePricing(nums[0],nums[1],nums[2],nums[3],nums[4]):null;
  function updateValue(i:number,value:string) {
    const next=values.map((v,j)=>i===j?value:v);
    setValues(next);
    const n=next.map(numeric);
    const valid=kind==='profit'?jobProfit(n[0],n[1],n[2],n[3],n[4],n[5],n[6]):comparePricing(n[0],n[1],n[2],n[3],n[4]);
    if(numeric(value)!==numeric(values[i]) && valid) trackCalculatorEngagement(kind);
  }
  const money=(v:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency}).format(v);
  const cell=(label:string,value:string)=><div key={label}><span>{label}</span><strong style={{fontSize:'clamp(19px,3vw,30px)'}}>{value}</strong></div>;
  return <section className={styles.planner} aria-labelledby="calculator-heading"><h2 id="calculator-heading">Use your own numbers</h2>
    <p>Fictional defaults, not vendor prices or customer results. Calculations run locally; your entries are neither stored nor submitted. Use one currency consistently.</p>
    <label className={styles.requested}>Currency display<select value={currency} onChange={e=>setCurrency(e.target.value==='AUD'?'AUD':'USD')}><option value="USD">USD</option><option value="AUD">AUD</option></select></label>
    <div className={styles.stages}>{fields.map(([label],i)=><label key={label}>{label}<input type="number" min="0" max="1000000" step={label.toLowerCase().includes('jobs per month')?'1':'any'} value={values[i]} onChange={e=>updateValue(i,e.target.value)}/></label>)}</div>
    <button type="button" className={styles.reset} onClick={()=>setValues(fields.map(f=>f[1]))}>Reset example</button>
    <div className={styles.results} aria-live="polite">
      {profit?<><div className={styles.metrics}>{cell('Direct costs',money(profit.direct))}{cell('Contribution per job',money(profit.contribution))}{cell('Allocated overhead',money(profit.allocation))}{cell('Estimated profit per job',money(profit.profit))}{cell('Operating margin',profit.margin===null?'Not applicable':profit.margin.toFixed(1)+'%')}{cell('Estimated monthly profit',money(profit.monthly))}</div><p>Before income tax and any omitted costs. Include owner labor at a realistic rate; do not count the same cost twice.</p></>:price?<><div className={styles.metrics}>{cell('Plan A monthly total',money(price.a))}{cell('Plan B monthly total',money(price.b))}{cell('Monthly difference',money(price.savings))}</div><p><strong>{price.cheaper==='Tie'?'Equal estimated cost':'Lower estimated cost: Plan '+price.cheaper}.</strong> {price.identical?'The quotes are identical at all volumes.':price.crossing===null?'No non-negative crossover for these linear fees.':'Estimated equal-cost volume: '+price.crossing.toLocaleString('en-US',{maximumFractionDigits:2})+' billable jobs/month. Compare adjacent whole-job volumes.'}</p><p>Only linear fees are modeled. Verify billing events, included allowances, tiers, taxes, and migration costs separately.</p></>:<p role="alert">Enter finite non-negative values and whole job counts{kind==='profit'?' (at least one completed job)':''}.</p>}
    </div></section>;
}
