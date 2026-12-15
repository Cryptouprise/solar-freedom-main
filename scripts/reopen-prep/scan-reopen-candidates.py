#!/usr/bin/env python3
"""Gate a noindexed blog article before it is reopened (decision card, plan item 12).

Applies the launch-gate claim rules from scripts/audit-indexable-trust-claims.py
verbatim (imported, not copied) to the article's own text, plus the owner rules
and docs/article-standard.md structure checks. Unlike the launch-gate audit, it
does not need the page to be in the sitemap, so it can run BEFORE a flip.

Usage: python3 scripts/reopen-prep/scan-reopen-candidates.py slug [slug ...]
Exit 0 only if every slug passes every check.
"""
from __future__ import annotations

import importlib.util
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("trust_audit", ROOT / "scripts/audit-indexable-trust-claims.py")
trust = importlib.util.module_from_spec(spec)
sys.modules["trust_audit"] = trust
spec.loader.exec_module(trust)  # type: ignore[union-attr]

OWNER_RULES = [
    ("STOP_PAYING_WORDING", re.compile(r"\bstop(?:ped|ping)? (?:all |your |making |the )?(?:pay(?:ing|ments?)|making payments)\b", re.I)),
    ("FREE_CANCELLATION_LETTER", re.compile(r"\bfree (?:solar )?(?:cancell?ation )?letters?\b", re.I)),
    ("FIRST_PARTY_FEE_OR_RESULT", re.compile(r"\bcontingency\b|\bno upfront\b|\bpay nothing\b|\bin our experience\b|\bour team(?:'s)? experience\b|\bwe (?:can|will) (?:often )?(?:cancel|negotiate|get)\b", re.I)),
    ("FIXED_RANGE_TIMELINE", re.compile(r"\b\d{1,3}\s?[–-]\s?\d{1,3} (?:days|weeks|months)\b(?![^.]{0,40}(?:after|before|of|from) )", re.I)),
]
CONVERSION = ("/free-cancellation-letter", "/how-it-works", "/calculator", "/compare")
LINK = re.compile(r"\[([^\]]+)\]\(([^)\s]+)\)")


def strip_md(text: str) -> str:
    return LINK.sub(r"\1", text or "").replace("**", "")


def words(text: str) -> int:
    return len(re.findall(r"[A-Za-z0-9$%'’.-]+", strip_md(text)))


def scan(rec: dict) -> dict:
    post = rec["post"]
    indexable = set(rec["indexableBlogSlugs"])
    redirected = set(rec["redirectSources"])
    known = set(rec["allSlugsKnown"])
    sections = post["content"]
    texts: list[str] = [post["title"], post["metaTitle"], post["metaDescription"], post["excerpt"], post.get("ctaText", ""), post.get("ctaSubtext", ""), post.get("heroCredential", "") or ""]
    for s in sections:
        if s.get("content"):
            texts.append(s["content"])
        texts.extend(s.get("items") or [])
        if s.get("caption"):
            texts.append(s["caption"])
        for st in s.get("stats") or []:
            texts.append(f"{st.get('value', '')} {st.get('label', '')}")
    for f in post["faq"]:
        texts.extend([f["q"], f["a"]])

    findings: list[str] = []
    for t in texts:
        plain = strip_md(t)
        for sentence in trust.sentences(plain):
            for rule in trust.RULES:
                if rule.pattern.search(sentence) and not trust.should_skip(rule, sentence):
                    findings.append(f"{rule.severity.upper()} {rule.code}: {sentence[:160]}")
            for code, pat in OWNER_RULES:
                if pat.search(sentence):
                    findings.append(f"OWNER {code}: {sentence[:160]}")
    findings = sorted(set(findings))

    links = [m.group(2) for t in texts for m in LINK.finditer(t)]
    external = sorted({u for u in links if u.startswith("http")})
    internal = [u for u in links if u.startswith("/")]
    bad_internal = []
    for u in internal:
        if u.startswith("/blog/"):
            slug = u[6:].split("#")[0].rstrip("/")
            if slug not in known or slug not in indexable or slug in redirected:
                bad_internal.append(u)
    bad_related = [s for s in post["relatedSlugs"] if s not in known or s not in indexable or s in redirected]

    first = sections[0] if sections else {}
    answer_words = words(first.get("content", "")) if first.get("type") == "p" else 0
    h2s = [s["content"] for s in sections if s["type"] == "h2"]
    q_h2 = [h for h in h2s if h.strip().endswith("?")]
    run = best = 0
    for s in sections:
        run = run + 1 if s["type"] == "p" else 0
        best = max(best, run)
    half = sections[: max(1, len(sections) // 2)]
    body_words = sum(words(t) for t in texts[7:])
    last_list_idx = max([i for i, s in enumerate(sections) if s["type"] == "list"], default=-1)

    checks = {
        "claims_clean": not findings,
        "runtime_suppressor_clean": not rec["suppressed"],
        "answer_first_40_60": 40 <= answer_words <= 60,
        "h2_at_least_2": len(h2s) >= 2,
        "h2_mostly_questions": len(h2s) > 0 and len(q_h2) * 2 >= len(h2s),
        "visual_in_first_half": any(s["type"] in ("image", "video", "stat-block") for s in half),
        "max_3_consecutive_p": best <= 3,
        "has_list": last_list_idx >= 0,
        "diy_recap_list_near_end": last_list_idx >= len(sections) - 4,
        "faq_at_least_4": len(post["faq"]) >= 4,
        "primary_citations_at_least_3": len(external) >= 3,
        "conversion_link": any(u.split("#")[0] in CONVERSION for u in internal),
        "internal_blog_links_indexable": not bad_internal,
        "related_slugs_indexable_3plus": not bad_related and len(post["relatedSlugs"]) >= 3,
        "meta_title_le_70": len(post["metaTitle"]) <= 70 and not post["metaTitle"].rstrip().endswith(("...", "…")),
        "meta_description_le_160": len(post["metaDescription"]) <= 160,
    }
    return {
        "slug": rec["slug"],
        "pass": all(checks.values()),
        "checks": checks,
        "answer_words": answer_words,
        "body_words": body_words,
        "h2": len(h2s),
        "question_h2": len(q_h2),
        "external_citations": external,
        "findings": findings,
        "suppressed": rec["suppressed"],
        "bad_internal_links": bad_internal,
        "bad_related": bad_related,
    }


def main() -> int:
    slugs = sys.argv[1:]
    if not slugs:
        print(__doc__)
        return 2
    raw = subprocess.run(["npx", "tsx", "scripts/reopen-prep/dump-articles.ts", *slugs], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    ok = True
    for rec in json.loads(raw):
        if rec.get("missing"):
            print(json.dumps({"slug": rec["slug"], "pass": False, "error": "slug not found"}))
            ok = False
            continue
        res = scan(rec)
        ok &= res["pass"]
        print(json.dumps(res, indent=2))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
