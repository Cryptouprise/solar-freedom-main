#!/usr/bin/env python3
"""23 Dec 2026 — city-page uniqueness pass (Dec 23 briefing item 6).

Adds one verified local utility question per priority city via the existing
localQuestions mechanism. Every claim is tied to an official or primary source
URL. Idempotent: skips a city if its marker question is already present.
"""
import json
import shutil
from datetime import datetime

PATH = "shared/priority-city-content.json"
STAMP = datetime.now().strftime("%H%M%S")
shutil.copy(PATH, f"/tmp/priority-city-content.json.{STAMP}.bak")
print(f"backed up with stamp {STAMP}")

data = json.load(open(PATH))

Q = {
    "/cancel-solar-contract/las-vegas-nv": {
        "q": "Which utility and export rules affect the value of my Las Vegas solar contract?",
        "a": "NV Energy serves Las Vegas and Nevada sets export credit tiers, so the savings a salesperson projected depend on which customer tier and rate class your agreement assumed. Pull your NV Energy interconnection approval and current rate class before any dispute: if the proposal's savings math assumed a tier or credit that does not match your account, that gap belongs in your records. Nevada's Attorney General Bureau of Consumer Protection accepts solar complaints from Clark County homeowners.",
        "sources": [
            {"label": "Nevada Attorney General — Bureau of Consumer Protection: Solar Systems", "url": "https://ag.nv.gov/Consumer/Consumer_Protection/Solar_Systems/"},
            {"label": "NV Energy — Residential", "url": "https://www.nvenergy.com/residential"},
        ],
    },
    "/cancel-solar-contract/cincinnati-oh": {
        "q": "Which utility and regulator matter for a Cincinnati solar contract dispute?",
        "a": "Duke Energy Ohio is the utility that processes your interconnection, and the Public Utilities Commission of Ohio (PUCO) is the regulator that takes consumer complaints about electric service. Your solar agreement itself is a contract with the installer or financier, so a PUCO complaint does not cancel it — but the interconnection and permission-to-operate records Duke holds are the factual backbone of any dispute about whether your system was ever properly activated.",
        "sources": [
            {"label": "PUCO — File a consumer complaint", "url": "https://puco.ohio.gov/consumer"},
            {"label": "Duke Energy — Generate Your Own (interconnection)", "url": "https://www.duke-energy.com/home/products/renewable-energy-generation"},
        ],
    },
    "/cancel-solar-contract/dallas-tx": {
        "q": "Who do I complain to about solar in Dallas — Oncor or someone else?",
        "a": "Oncor is the wires company: it delivers power and processes interconnection, but it does not sell you electricity, so your retail electric provider (REP) controls what surplus solar is worth and Oncor does not set it. Texas has no statewide net-metering mandate, which is why the savings figure in a Dallas sales pitch depends entirely on which REP plan the salesperson assumed. For service disputes, the Public Utility Commission of Texas takes electric complaints at 1-888-782-8477; for contract and sales disputes, keep the proposal and compare it with your actual REP bill.",
        "sources": [
            {"label": "Public Utility Commission of Texas — Electric complaints", "url": "https://www.puc.texas.gov/consumer-help/electricity/electric-complaints/Default.aspx"},
            {"label": "Oncor — Residential", "url": "https://www.oncor.com/residential"},
        ],
    },
    "/cancel-solar-contract/hartford-ct": {
        "q": "How do Connecticut's Eversource and UI rules change a Hartford solar exit?",
        "a": "Eversource and United Illuminating are the two utilities in Connecticut, and since January 1, 2022 new residential solar customers are compensated through the Residential Renewable Energy Solutions program rather than classic net metering. That matters for a dispute because a sales proposal written around old net-metering math no longer matches how your account is actually credited. The Public Utilities Regulatory Authority (PURA) regulates the utilities, and the Department of Consumer Protection handles marketplace complaints; neither cancels a contract, but both create dated records.",
        "sources": [
            {"label": "PURA — Residential Renewable Energy Solutions", "url": "https://portal.ct.gov/pura"},
            {"label": "Connecticut Department of Consumer Protection — Complaint Center", "url": "https://portal.ct.gov/dcp"},
        ],
    },
    "/cancel-solar-contract/denver-co": {
        "q": "Does my Denver solar contract follow me if I sell the house?",
        "a": "If Xcel Energy interconnects your system, the interconnection agreement is tied to the account holder, and under Xcel's own Solar*Rewards rules a new homeowner signs a new interconnection agreement to receive the net-metered rate. Add that step to any home-sale plan: your buyer's lender and title company will also find the UCC-1 fixture filing if your lease or loan recorded one. Gather the interconnection agreement, the current Solar*Rewards or net-metering enrollment, and the financing documents before you list.",
        "sources": [
            {"label": "Xcel Energy — Solar*Rewards Colorado FAQ", "url": "https://www.xcelenergy.com/staticfiles/xe-responsive/Programs%20and%20Rebates/Residential/CO-SR-Existing-Customer-FAQ.pdf"},
            {"label": "Colorado Attorney General — File a complaint", "url": "https://coag.gov/complaint/"}
        ],
    },
}

added, skipped = [], []
for path, item in Q.items():
    entry = data[path]
    lq = entry.setdefault("localQuestions", [])
    if any(i["q"] == item["q"] for i in lq):
        skipped.append(path)
        continue
    lq.append(item)
    added.append(path)

json.dump(data, open(PATH, "w"), indent=2, ensure_ascii=False)
open(PATH, "a").write("\n")
print(f"added: {len(added)} -> {added}")
print(f"skipped: {len(skipped)}")
