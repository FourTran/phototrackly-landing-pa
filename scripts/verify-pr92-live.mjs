import assert from 'node:assert/strict';
import { insights } from '../lib/insights.ts';
const origin='https://phototrackly.com';
const booking='https://calendly.com/f4urtran/phototrackly-demo';
async function read(path){const r=await fetch(origin+path);assert.equal(r.status,200,path);return r.text()}
for(const path of ['/insights','/resources']){
 const html=await read(path);
 assert.ok(html.includes('href="'+booking+'"'),path+' demo');
 assert.ok(/data-track="demo_cta_click"/.test(html),path+' analytics CTA');
 assert.ok(/request a callback/i.test(html)&&/<form\b/.test(html),path+' callback');
 console.log('LIVE_HUB_DEMO_CALLBACK_VERIFIED',path);
}
const xml=await read('/sitemap.xml');
const latest=Math.max(...insights.map(a=>Date.parse(a.publishedAt??'')).filter(Number.isFinite));
const nodes=xml.match(/<url>[\s\S]*?<\/url>/g)??[];
const hub=nodes.find(n=>n.includes('<loc>'+origin+'/insights</loc>'));
assert.ok(hub);
assert.equal(Date.parse(hub.match(/<lastmod>(.*?)<\/lastmod>/)[1]),latest);
assert.equal(insights.length,94);
assert.equal(nodes.filter(n=>n.includes('<loc>'+origin+'/insights/')).length,94);
console.log('LIVE_SITEMAP_HUB_VERIFIED',new Date(latest).toISOString(),nodes.length,94);
for(const a of insights){
 const html=await read('/insights/'+a.slug);
 const raw=[...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 const schema=raw.find(x=>x['@type']==='Article');assert.ok(schema,a.slug);
 const meta=html.match(/<meta property="article:modified_time" content="([^"]+)"/)?.[1];
 assert.equal(meta??null,schema.dateModified??null,a.slug);
 if(meta){assert.ok(Date.parse(meta)>=Date.parse(schema.datePublished),a.slug);assert.ok(html.includes('dateTime="'+meta+'"')||html.includes('datetime="'+meta+'"'),a.slug+' visible date');}
}
console.log('LIVE_ARTICLE_METADATA_VERIFIED',insights.length);
