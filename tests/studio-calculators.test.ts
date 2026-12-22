import assert from 'node:assert/strict';
import test from 'node:test';
import { jobProfit,comparePricing } from '../lib/studio-calculators';
test('profit example',()=>{const r=jobProfit(450,120,80,30,20,3000,60)!;assert.equal(r.profit,150);assert.equal(r.monthly,9000);assert.equal(r.allocation,50);});
test('profit zero revenue and invalid volume',()=>{assert.equal(jobProfit(0,1,2,3,4,5,1)!.margin,null);assert.equal(jobProfit(100,1,2,3,4,5,0),null);});
test('pricing crossover and unequal costs',()=>{assert.equal(comparePricing(30,0,6,120,2)!.cheaper,'Tie');assert.equal(comparePricing(30,0,6,120,2)!.crossing,30);assert.equal(comparePricing(20,0,6,120,2)!.savings,40);assert.equal(comparePricing(40,0,6,120,2)!.cheaper,'B');});
test('parallel pricing and invalid inputs',()=>{assert.equal(comparePricing(1,1,2,1,2)!.identical,true);assert.equal(comparePricing(1,1,2,2,2)!.crossing,null);assert.equal(comparePricing(1.5,1,2,2,2),null);});
