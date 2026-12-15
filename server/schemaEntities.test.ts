/**
 * Guards for the about/mentions entity mechanism (40-hour plan §G, Dec 15 2026).
 * See shared/schema-entities.json for the rules being enforced.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import data from "../shared/schema-entities.json";
import { aliasAppears, resolveSchemaEntities } from "../shared/schema-entities.mjs";

const ROOT = path.resolve(__dirname, "..");

describe("schema about/mentions entities", () => {
  it("emits nothing on the frozen GoodLeap page or the measured Blue Raven, ADT and Tesla pages", () => {
    const text = "Sunrun FTC CFPB Truth in Lending Act GoodLeap Tesla ADT Blue Raven";
    for (const p of [
      "/blog/goodleap-solar-loan-problems",
      "/cancel-goodleap-solar-contract",
      "/blog/blue-raven-solar-complaints",
      "/cancel-blue-raven-solar-solar-contract",
      "/blog/adt-solar-complaints",
      "/cancel-adt-solar-solar-contract",
      "/blog/tesla-solar-complaints-cancel-contract",
      "/blog/solarcity-contract-problems-tesla",
      "/cancel-tesla-solar-solar-contract",
    ]) {
      expect(resolveSchemaEntities(data, p, text), p).toEqual({});
    }
  });

  it("only marks up entities whose name appears in the visible text", () => {
    expect(resolveSchemaEntities(data, "/blog/how-to-cancel-sunrun-contract-2026", "Nothing relevant here")).toEqual({});
    const r = resolveSchemaEntities(data, "/blog/how-to-cancel-sunrun-contract-2026", "Sunrun agreements and the FTC Cooling-Off Rule");
    expect(r.about?.map((e: any) => e.name)).toEqual(["Sunrun"]);
    expect(r.mentions?.map((e: any) => e.name)).toEqual(["Federal Trade Commission", "FTC Cooling-Off Rule (16 CFR Part 429)"]);
  });

  it("never auto-mentions a company the page is not about", () => {
    const r = resolveSchemaEntities(data, "/blog/solar-contract-red-flags", "Unlike Sunrun or SunPower, check the CSLB licence.");
    expect(r.about).toBeUndefined();
    expect(r.mentions?.map((e: any) => e.name)).toEqual(["Contractors State License Board"]);
  });

  it("matches acronyms case-sensitively and on word boundaries", () => {
    expect(aliasAppears("UCC", "a UCC-1 fixture filing")).toBe(true);
    expect(aliasAppears("UCC", "succ ucc")).toBe(false);
    expect(aliasAppears("FTC", "softcopy")).toBe(false);
    expect(aliasAppears("Sunrun", "sunrun.com")).toBe(true);
  });

  it("never leaks aliases into JSON-LD and keeps sameAs to Wikipedia or official https URLs", () => {
    for (const [key, entity] of Object.entries<any>(data.entities)) {
      expect(entity.aliases?.length, key).toBeGreaterThan(0);
      for (const u of [entity.url, ...(entity.sameAs ?? [])].filter(Boolean)) {
        expect(u, key).toMatch(/^https:\/\//);
      }
      for (const u of entity.sameAs ?? []) expect(u, key).toMatch(/^https:\/\/en\.wikipedia\.org\/wiki\//);
    }
    const r = resolveSchemaEntities(data, "/cancel-sunrun-solar-contract", "Sunrun TILA");
    expect(JSON.stringify(r)).not.toContain("aliases");
  });

  it("every aboutRule points at a defined entity", () => {
    for (const rule of data.aboutRules) for (const key of rule.about) expect(data.entities, key).toHaveProperty(key);
  });

  it("is wired into the pre-render source parts, the client and the DB-post renderer", () => {
    const read = (p: string) => fs.readFileSync(path.join(ROOT, p), "utf8");
    expect(read("scripts/prerender.p1.txt")).toContain('from "../shared/schema-entities.mjs"');
    expect(read("scripts/prerender.p3.txt")).toContain("pageSchemaEntities(meta, urlPath, pageType)");
    expect(read("client/src/pages/BlogPost.tsx").match(/resolveSchemaEntities\(/g)?.length).toBe(2);
    expect(read("server/seo-meta.ts")).toContain("resolveSchemaEntities(");
  });
});
