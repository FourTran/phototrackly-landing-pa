import assert from 'node:assert/strict';
import test from 'node:test';
import { planCapacity } from '../lib/studio-capacity';
const stages = [{name:'Capture',available:48,carryover:6,minutesPerJob:75},{name:'Editing',available:24,carryover:4,minutesPerJob:60},{name:'Review',available:12,carryover:2,minutesPerJob:15}];
test('fictional example respects all stages',()=>{const p=planCapacity(stages,30)!;assert.deepEqual(p.rows.map(s=>s.capacity),[33,20,40]);assert.equal(p.capacity,20);assert.equal(p.admitted,20);assert.equal(p.deferred,10);assert.deepEqual(p.bottlenecks,['Editing']);});
test('existing overload is not treated as free capacity',()=>{const p=planCapacity(stages.map((s,i)=>i===0?{...s,carryover:50}:s),5)!;assert.equal(p.capacity,0);assert.equal(p.rows[0].carryoverShortfall,2);assert.equal(p.deferred,5);});
test('invalid numbers fail closed',()=>{assert.equal(planCapacity(stages,NaN),null);assert.equal(planCapacity(stages,1.5),null);assert.equal(planCapacity(stages.map(s=>({...s,minutesPerJob:0})),5),null);assert.equal(planCapacity(stages.map(s=>({...s,available:-1})),5),null);});
test('zero demand and tied stages',()=>{const p=planCapacity(stages.map(s=>({...s,available:0,carryover:0})),0)!;assert.equal(p.admitted,0);assert.equal(p.deferred,0);assert.equal(p.bottlenecks.length,3);});
