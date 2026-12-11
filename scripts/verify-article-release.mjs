import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { insights } from '../lib/insights.ts';
import { openJobCutoverDraft as draft } from '../lib/insights-open-job-cutover-draft.ts';

const digest = b => createHash('sha256').update(b).digest('hex');
const day = v => new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(v));
const today = day(Date.now());
async function get(url, mime) {
  const r = await fetch(url, {redirect:'error',signal:AbortSignal.timeout(30000)});
  assert.equal(r.status,200,url);
  if(mime) assert.match(r.headers.get('content-type')||'',mime,url);
  return Buffer.from(await r.arrayBuffer());
}
function webp(b) {
  assert.ok(b.length>10000 && b.length<=2000000);
  assert.equal(b.toString('ascii',0,4),'RIFF');
  assert.equal(b.toString('ascii',8,12),'WEBP');
  assert.equal(b.readUInt32LE(4)+8,b.length);
}
const current = insights.filter(a=>a.slug!==draft.slug);
assert.equal(new Set(insights.map(a=>a.slug)).size,insights.length);
assert.equal(new Set([...current.map(a=>a.image),draft.image]).size,current.length+1);
const b=await get(draft.image,/^image\/webp(?:;|$)/i);
webp(b);
assert.equal(b.length,125356);
assert.equal(digest(b),'d124f5e274ad8395755182b551ef46c9d66bf9a83ffccef045a15fd6492fb88d');
console.log('COVER_HTTP_MIME_SHA256_VERIFIED',digest(b),b.length);
const hashes=new Set([digest(b)]);
for(const a of current){
  const bytes=a.image.startsWith('/')?await readFile('public'+a.image):await get(a.image,/^image\/webp(?:;|$)/i);
  webp(bytes);
  const h=digest(bytes);
  assert.ok(!hashes.has(h),'Duplicate bytes: '+a.slug);
  hashes.add(h);
}
console.log('CATALOG_BYTE_UNIQUENESS_VERIFIED',hashes.size);
const xml=(await get('https://phototrackly.com/sitemap.xml',/xml/i)).toString();
const liveSlugs=[...xml.matchAll(/<loc>https:\/\/phototrackly\.com\/insights\/([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(liveSlugs).size,liveSlugs.length);
assert.ok(!liveSlugs.includes(draft.slug),'Article already public');
const known=new Map(current.map(a=>[a.slug,a]));
assert.ok(liveSlugs.length>0 && liveSlugs.every(s=>known.has(s)),'Unexpected live article; reconcile first');
assert.ok(current.every(a=>a.publishedAt && Number.isFinite(Date.parse(a.publishedAt))));
assert.equal(current.filter(a=>day(a.publishedAt)===today).length,0,'Daily new article allowance already used');
console.log('PUBLIC_SITEMAP_AND_DAILY_ALLOWANCE_VERIFIED',today,liveSlugs.length);
