import { GoogleAuth } from "google-auth-library";
const raw=process.env.GA4_SERVICE_ACCOUNT_JSON;
let creds=JSON.parse(raw);
if(creds.private_key&&creds.private_key.includes("\\n")) creds.private_key=creds.private_key.replace(/\\n/g,"\n");
const auth=new GoogleAuth({credentials:creds,scopes:["https://www.googleapis.com/auth/analytics.readonly"]});
const c=await auth.getClient(); const t=await c.getAccessToken();
const P="530239045";
async function run(body){
  const r=await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${P}:runReport`,{
    method:"POST",headers:{Authorization:`Bearer ${t.token}`,"Content-Type":"application/json"},
    body:JSON.stringify(body)});
  const txt=await r.text();
  return {ok:r.ok,status:r.status,data:r.ok?JSON.parse(txt):txt.slice(0,400)};
}

console.log("=== 1. METADATA: any generative-AI dimensions? ===");
const md=await run({dateRanges:[{startDate:"2026-11-01",endDate:"2026-12-10"}],dimensions:[{name:"date"}],metrics:[{name:"sessions"}],limit:1});
// The metadata endpoint is separate; use it.
const mr=await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${P}/metadata`,{headers:{Authorization:`Bearer ${t.token}`}});
if(mr.ok){
  const meta=await mr.json();
  const hits=(meta.dimensions||[]).filter(d=>/generat|ai|assist|llm|chatgpt|gemini|perplex|ai_|source|medium|manual/i.test(d.apiName+d.uiName));
  console.log("  candidate dimensions:");
  for(const d of hits.slice(0,40)) console.log(`    ${d.apiName.padEnd(42)} ${d.uiName}`);
  const mhits=(meta.metrics||[]).filter(m=>/generat|ai/i.test(m.apiName+m.uiName));
  console.log("  candidate metrics:");
  for(const m of mhits.slice(0,20)) console.log(`    ${m.apiName.padEnd(42)} ${m.uiName}`);
} else {
  console.log("  metadata HTTP",mr.status);
}

console.log("\n=== 2. sessions by sessionDefaultChannelGroup (Nov 1 - Dec 10) ===");
const ch=await run({dateRanges:[{startDate:"2026-11-01",endDate:"2026-12-10"}],
  dimensions:[{name:"sessionDefaultChannelGroup"}],
  metrics:[{name:"sessions"},{name:"totalUsers"},{name:"keyEvents"}],limit:20});
if(ch.ok){ for(const r of ch.data.rows||[]) console.log(`  ${r.dimensionValues[0].value.padEnd(24)} sessions ${r.metricValues[0].value.padStart(6)}  users ${r.metricValues[1].value.padStart(6)}  keyEvents ${r.metricValues[2].value}`); }
else console.log("  ",ch.status,ch.data);

console.log("\n=== 3. sessions by sessionSource / medium (top 20) ===");
const src=await run({dateRanges:[{startDate:"2026-11-01",endDate:"2026-12-10"}],
  dimensions:[{name:"sessionSource"},{name:"sessionMedium"}],
  metrics:[{name:"sessions"}],limit:20,orderBys:[{metric:{metricName:"sessions"},desc:true}]});
if(src.ok){ for(const r of src.data.rows||[]) console.log(`  ${r.dimensionValues[0].value.slice(0,28).padEnd(28)} / ${r.dimensionValues[1].value.slice(0,14).padEnd(14)}  ${r.metricValues[0].value.padStart(6)}`); }
else console.log("  ",src.status,src.data);
