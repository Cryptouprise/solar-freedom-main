import { GoogleAuth } from "google-auth-library";
const raw=process.env.GA4_SERVICE_ACCOUNT_JSON;
let creds=JSON.parse(raw);
if(creds.private_key&&creds.private_key.includes("\\n")) creds.private_key=creds.private_key.replace(/\\n/g,"\n");
const auth=new GoogleAuth({credentials:creds,scopes:["https://www.googleapis.com/auth/analytics.readonly"]});
const c=await auth.getClient(); const t=await c.getAccessToken();
const P="530239045";
async function run(body){
  const r=await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${P}:runReport`,{
    method:"POST",headers:{Authorization:`Bearer ${t.token}`,"Content-Type":"application/json"},body:JSON.stringify(body)});
  return r.ok?await r.json():{error:r.status,msg:(await r.text()).slice(0,200)};
}
console.log("=== GA4 daily, 1 Nov - 10 Dec 2026 ===");
const r=await run({dateRanges:[{startDate:"2026-11-01",endDate:"2026-12-10"}],
  dimensions:[{name:"date"}],metrics:[{name:"sessions"},{name:"totalUsers"},{name:"screenPageViews"}],
  limit:100,orderBys:[{dimension:{dimensionName:"date"}}]});
if(r.error){console.log(" ",r.error,r.msg);process.exit(0);}
let sum=0;
for(const row of r.rows||[]){
  const d=row.dimensionValues[0].value;
  const iso=`${d.slice(0,4)}-${d.slice(4,6)}-${d.slice(6,8)}`;
  const s=Number(row.metricValues[0].value);
  sum+=s;
  console.log(`  ${iso}  sessions ${String(s).padStart(4)}  users ${String(row.metricValues[1].value).padStart(4)}  pageviews ${String(row.metricValues[2].value).padStart(4)}`);
}
console.log(`\n  TOTAL sessions: ${sum} over ${(r.rows||[]).length} days`);
console.log(`  days with ZERO sessions: ${40-(r.rows||[]).length}`);
console.log();
console.log("=== 2. how far back does GA4 have ANY data? ===");
const wide=await run({dateRanges:[{startDate:"2026-01-01",endDate:"2026-12-10"}],
  dimensions:[{name:"yearMonth"}],metrics:[{name:"sessions"}],limit:30,
  orderBys:[{dimension:{dimensionName:"yearMonth"}}]});
if(!wide.error){
  for(const row of wide.rows||[]) console.log(`  ${row.dimensionValues[0].value}  ${String(row.metricValues[0].value).padStart(6)}`);
}
