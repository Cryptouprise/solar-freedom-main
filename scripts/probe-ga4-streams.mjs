import { GoogleAuth } from "google-auth-library";
const raw=process.env.GA4_SERVICE_ACCOUNT_JSON;
let creds=JSON.parse(raw);
if(creds.private_key&&creds.private_key.includes("\\n")) creds.private_key=creds.private_key.replace(/\\n/g,"\n");
const auth=new GoogleAuth({credentials:creds,scopes:["https://www.googleapis.com/auth/analytics.readonly"]});
const c=await auth.getClient(); const t=await c.getAccessToken();

// Find every property and its data streams.
const acct=await fetch("https://analyticsadmin.googleapis.com/v1beta/accountSummaries",{headers:{Authorization:`Bearer ${t.token}`}});
const d=await acct.json();
for(const a of d.accountSummaries||[]){
  for(const p of a.propertySummaries||[]){
    const pid=p.property.replace("properties/","");
    const sr=await fetch(`https://analyticsadmin.googleapis.com/v1beta/properties/${pid}/dataStreams`,{headers:{Authorization:`Bearer ${t.token}`}});
    if(!sr.ok){ console.log(`  ${p.displayName} (${pid}): streams HTTP ${sr.status}`); continue; }
    const sd=await sr.json();
    console.log(`  PROPERTY ${p.displayName} (${pid})`);
    for(const s of sd.dataStreams||[]){
      const mid = s.webStreamData?.measurementId || "(none)";
      console.log(`    stream: ${s.displayName}  type=${s.type}  measurementId=${mid}  url=${s.webStreamData?.defaultUri||"-"}`);
    }
  }
}
console.log();
console.log("  Looking for G-WVL7BKD68V (the ID actually installed on the live site).");
