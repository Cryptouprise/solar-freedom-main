import { GoogleAuth } from "google-auth-library";
const raw=process.env.GA4_SERVICE_ACCOUNT_JSON;
let creds=JSON.parse(raw);
if(creds.private_key&&creds.private_key.includes("\\n")) creds.private_key=creds.private_key.replace(/\\n/g,"\n");
const auth=new GoogleAuth({credentials:creds,scopes:["https://www.googleapis.com/auth/analytics.readonly"]});
const c=await auth.getClient();
const t=await c.getAccessToken();
const r=await fetch("https://analyticsadmin.googleapis.com/v1beta/accountSummaries",{
  headers:{Authorization:`Bearer ${t.token}`}});
if(!r.ok){console.log("  HTTP",r.status,(await r.text()).slice(0,300));process.exit(0);}
const d=await r.json();
for(const a of d.accountSummaries||[]){
  console.log(`  account: ${a.displayName}`);
  for(const p of a.propertySummaries||[]){
    console.log(`    property: ${p.displayName}  (${p.property.replace("properties/","")})`);
  }
}
