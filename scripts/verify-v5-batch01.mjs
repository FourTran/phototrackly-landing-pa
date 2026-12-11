import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {insights} from '../lib/insights.ts';
const assets=[
  {
    "slug": "multi-location-property-media-studio-permissions",
    "drive": "1GWezBnXgHGuGLS9J6WLGP-H6Y0gXrUA3",
    "key": "insights/multi-location-property-media-studio-permissions-v1.webp",
    "url": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/multi-location-property-media-studio-permissions-v1.webp",
    "size": 189478,
    "sha": "b08bd1e960e323a079ef35ba3df2c5f6ebe56949bdcb1d74db99ecc50e6be038"
  },
  {
    "slug": "balance-photographer-editor-weekly-capacity",
    "drive": "1lsp-akiS1dJL4AMReF7dq5d4ZcoOC0vU",
    "key": "insights/balance-photographer-editor-weekly-capacity-v1.webp",
    "url": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/balance-photographer-editor-weekly-capacity-v1.webp",
    "size": 120196,
    "sha": "84a5f4405ebf02fbc5fef861a262e2df88da5ea070ec83240031e02fb12e638a"
  },
  {
    "slug": "evaluate-property-media-demo-with-sample-job",
    "drive": "1Y3KGx33WjqTbvyUQpmUtYNpPMW9dG9zK",
    "key": "insights/evaluate-property-media-demo-with-sample-job-v1.webp",
    "url": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/evaluate-property-media-demo-with-sample-job-v1.webp",
    "size": 146718,
    "sha": "f068b4676950a99fe110641e69ec20c13ec995e08a97b64a78ac4d6a3f68c8b2"
  },
  {
    "slug": "cross-branch-property-media-delivery-exceptions",
    "drive": "1C6Mu-Bl_M4xqqs-2g968BJsvnUeBv4_8",
    "key": "insights/cross-branch-property-media-delivery-exceptions-v1.webp",
    "url": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/cross-branch-property-media-delivery-exceptions-v1.webp",
    "size": 162622,
    "sha": "9e322520f5f83cbdfb9bb362f53ba7ae6f483448f5122c425b6db669bf6eac81"
  },
  {
    "slug": "property-media-service-handoff-acceptance",
    "drive": "1dCE77cnT67DiiUFLQL0ZsY2_tdWiiw2d",
    "key": "insights/property-media-service-handoff-acceptance-v1.webp",
    "url": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/property-media-service-handoff-acceptance-v1.webp",
    "size": 210634,
    "sha": "1ef8c427a6a1514baee8683a77341fc9fb42aa326898e4ad56198dba0a8b43b7"
  },
  {
    "slug": "shared-camera-drone-equipment-scheduling",
    "drive": "1qx_QiRzjhOPl7-had9X0hHFaU4SyeYQO",
    "key": "insights/shared-camera-drone-equipment-scheduling-v1.webp",
    "url": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/shared-camera-drone-equipment-scheduling-v1.webp",
    "size": 167694,
    "sha": "80b3a1bf8c9ebbbfee087e8fa7a3fa90d194e7562739b82bbb032263699ff565"
  },
  {
    "slug": "overdue-property-media-job-escalation",
    "drive": "1LZlCYow4mNLnM0MgV5vxkqKU5v031AD2",
    "key": "insights/overdue-property-media-job-escalation-v1.webp",
    "url": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/overdue-property-media-job-escalation-v1.webp",
    "size": 144518,
    "sha": "674b0c55b2590284fad7e2f922e3bfebb47ebb3e2dc8cb94b3931b8de55cc7c4"
  }
];
const hash=b=>createHash('sha256').update(b).digest('hex');
async function get(url,mime){const r=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(30000)});assert.equal(r.status,200,url);assert.match(r.headers.get('content-type')||'',mime,url);return Buffer.from(await r.arrayBuffer());}
function webp(b){assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(b.readUInt32LE(4)+8,b.length);assert.ok(b.length>10000&&b.length<=2000000);}
const seen=new Set();
for(const a of insights){const b=a.image.startsWith('/')?await readFile('public'+a.image):await get(a.image,/^image\/webp(?:;|$)/i);webp(b);const h=hash(b);assert.ok(!seen.has(h),a.slug);seen.add(h);}
console.log('CATALOG_HASHES_VERIFIED',seen.size);
for(const a of assets){assert.ok(!insights.some(x=>x.slug===a.slug||x.image===a.url),a.slug);const b=await get(a.url,/^image\/webp(?:;|$)/i);webp(b);assert.equal(b.length,a.size);assert.equal(hash(b),a.sha);assert.ok(!seen.has(a.sha),a.slug);seen.add(a.sha);console.log('UNUSED_COVER_VERIFIED',a.slug,a.sha,b.length);}
console.log('BATCH_HASHES_VERIFIED',seen.size);
const origin='https://phototrackly.com',slug='reconcile-open-real-estate-photography-jobs-before-switching-software',url=origin+'/insights/'+slug;
const html=(await get(url,/text\/html/i)).toString();
const links=html.match(/<link\b[^>]*>/gi)||[];
assert.ok(links.some(t=>/rel=["']canonical["']/i.test(t)&&t.includes('href="'+url+'"')),'Canonical missing');
assert.ok((html.match(/<a\b[^>]*>/gi)||[]).some(t=>t.includes('href="https://calendly.com/f4urtran/phototrackly-demo"')),'Demo link missing');
assert.ok(html.includes('How to Reconcile Open Real Estate Photography Jobs Before Switching Software'));
const xml=(await get(origin+'/sitemap.xml',/xml/i)).toString();
const live=[...xml.matchAll(/<loc>https:\/\/phototrackly\.com\/insights\/([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(live.length,94);assert.equal(new Set(live).size,94);assert.ok(live.includes(slug));
console.log('LIVE_PR91_HTTP_CANONICAL_DEMO_SITEMAP_VERIFIED',live.length,url);
