#!/usr/bin/env node
/**
 * Honest CTR baselines for breakyoursolarcontract.com.
 *
 * Written 11 Dec 2026 after finding that the Search Console QUERY dimension
 * returns only 33.6% of the impressions the DATE total reports (6,149 of 18,301
 * over 1 Nov - 10 Dec). Google withholds attribution for low-volume queries, and
 * the queries it does attribute skew toward the ones where the site ranks well,
 * so any CTR computed from query rows is biased upward and cannot serve as a
 * baseline. The PAGE dimension reconciles to the date total and is the only one
 * that should be used for a site or page baseline.
 *
 * Run before computing any CTR number. If the dimension total does not reconcile
 * to the date total, the number is not a baseline.
 *
 * Usage: node scripts/probe-honest-baseline.mjs
 */
import { google } from "googleapis";
const KEY="/home/ubuntu/skills/gsc-ga4/references/gsc-key.json";
const auth=new google.auth.GoogleAuth({keyFile:KEY,scopes:["https://www.googleapis.com/auth/webmasters.readonly"]});
const client=await auth.getClient();
const sc=google.searchconsole({version:"v1",auth:client});
const PROP="sc-domain:breakyoursolarcontract.com";
async function q(start,end,dims,limit=500){
  const r=await sc.searchanalytics.query({siteUrl:PROP,requestBody:{
    startDate:start,endDate:end,dimensions:dims,rowLimit:limit,dataState:"all"}});
  return r.data.rows||[];
}

console.log("=== HONEST SITE CTR BASELINE (page dimension = complete) ===\n");
console.log("window                        | clicks | impressions |   CTR");
console.log("------------------------------|--------|-------------|-------");
const WINDOWS=[
  ["2026-11-01","2026-12-10","1 Nov - 10 Dec (audit window)"],
  ["2026-11-10","2026-12-08","10 Nov - 8 Dec (briefing window)"],
  ["2026-11-13","2026-12-10","13 Nov - 10 Dec (28 days)"],
  ["2026-12-01","2026-12-10","1 - 10 Dec (current month)"],
];
for(const [s,e,label] of WINDOWS){
  const r=await q(s,e,["date"]);
  const imp=r.reduce((a,x)=>a+x.impressions,0), clk=r.reduce((a,x)=>a+x.clicks,0);
  console.log(`  ${label.padEnd(28)} | ${String(clk).padStart(6)} | ${String(imp).padStart(11)} | ${(clk/imp*100).toFixed(2).padStart(5)}%`);
}

console.log("\n\n=== WHY QUERY-LEVEL CTR IS UNUSABLE AS A BASELINE ===\n");
const page=await q("2026-11-01","2026-12-10",["page"]);
const query=await q("2026-11-01","2026-12-10",["query"]);
const pImp=page.reduce((a,x)=>a+x.impressions,0), pClk=page.reduce((a,x)=>a+x.clicks,0);
const qImp=query.reduce((a,x)=>a+x.impressions,0), qClk=query.reduce((a,x)=>a+x.clicks,0);
console.log(`  page dimension:  ${pImp} impressions, ${pClk} clicks, CTR ${(pClk/pImp*100).toFixed(2)}%`);
console.log(`  query dimension: ${qImp} impressions, ${qClk} clicks, CTR ${(qClk/qImp*100).toFixed(2)}%`);
console.log(`  the query view drops ${(pImp-qImp)} impressions (${((1-qImp/pImp)*100).toFixed(1)}%) that Google does not attribute.`);
console.log();
console.log("  The query view keeps only the queries with enough volume to be attributable, and");
console.log("  those are disproportionately the queries where we rank WELL. So a CTR computed");
console.log("  from query rows is biased upward and cannot be used as the baseline a future");
console.log("  change is judged against. This matters because the 11 Dec briefing asked for");
console.log("  honest CTR baselines, and the honest answer is that the page dimension is the");
console.log("  only one that reconciles to the date total.");

console.log("\n\n=== MONEY PAGES: full-window baseline (page dimension) ===\n");
console.log("page                                      | clicks | impressions |   CTR |   pos");
console.log("------------------------------------------|--------|-------------|-------|------");
const MONEY=[
 ["goodleap-solar-loan-cancellation-hidden-fees-2026","GoodLeap (FROZEN to 24 Dec)"],
 ["sunrun-solar-contract-cancellation-2026","Sunrun cancellation"],
 ["blue-raven-solar-complaints","Blue Raven (experiment 11 Dec)"],
 ["how-to-get-out-of-a-solar-contract","How to get out"],
 ["adt-solar-complaints","ADT (retrofit 11 Dec)"],
 ["tesla-solar-solarcity-complaints-cancel-2026","Tesla (retrofit 11 Dec)"],
];
for(const [slug,label] of MONEY){
  const row=page.find(p=>p.keys[0].includes(slug));
  if(!row){ console.log(`  ${label.slice(0,40).padEnd(40)} |      - |           - |     - |    -`); continue; }
  console.log(`  ${label.slice(0,40).padEnd(40)} | ${String(row.clicks).padStart(6)} | ${String(row.impressions).padStart(11)} | ${(row.ctr*100).toFixed(2).padStart(5)}% | ${row.position.toFixed(1).padStart(5)}`);
}

console.log("\n\n=== HOW MUCH OF THE SITE'S IMPRESSION VOLUME IS UNREACHABLE ===\n");
const deep=page.filter(p=>p.position>20);
const dImp=deep.reduce((a,x)=>a+x.impressions,0);
const allImp=page.reduce((a,x)=>a+x.impressions,0);
const dClk=deep.reduce((a,x)=>a+x.clicks,0);
console.log(`  pages averaging beyond position 20: ${deep.length} of ${page.length}`);
console.log(`  their impressions: ${dImp} of ${allImp} = ${(dImp/allImp*100).toFixed(1)}%`);
console.log(`  their clicks: ${dClk}`);
console.log(`  => ${(dImp/allImp*100).toFixed(0)}% of everything Google shows us for sits where nobody clicks.`);
console.log(`  => that is the size of the ranking problem, stated in the only currency that matters.`);
