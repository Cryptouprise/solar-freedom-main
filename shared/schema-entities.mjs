/**
 * Resolve schema.org `about` / `mentions` entities for a page (40-hour plan §G).
 *
 * The data lives in shared/schema-entities.json. The caller passes it in so this
 * module works unchanged in the pre-render script (which reads JSON with fs), the
 * Vite client and the server, without depending on JSON import attributes.
 *
 * Guarantees, each enforced here rather than trusted to the data:
 * - Paths matching `excludedPathPattern` (frozen/measured pages) get nothing.
 * - An entity is emitted only if one of its aliases appears in `visibleText`,
 *   the page's own rendered text. Markup never describes what a reader can't see.
 * - Company entities are only ever `about` (from a slug rule), never auto-mentioned.
 * - Output is plain schema.org objects; `aliases` never leak into JSON-LD.
 */

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Whole-word alias match. All-caps aliases (FTC, UCC, TILA) are case-sensitive. */
export function aliasAppears(alias, text) {
  const caseSensitive = alias === alias.toUpperCase() && /[A-Z]/.test(alias);
  const pattern = new RegExp(`(^|[^A-Za-z0-9])${escapeRegExp(alias)}(?=$|[^A-Za-z0-9])`, caseSensitive ? "" : "i");
  return pattern.test(text);
}

function toSchemaEntity(entity) {
  const { aliases: _aliases, ...rest } = entity;
  const out = { ...rest };
  if (!out.sameAs || out.sameAs.length === 0) delete out.sameAs;
  return out;
}

function isCompany(entity) {
  return entity["@type"] === "Organization";
}

/**
 * @param {object} data parsed shared/schema-entities.json
 * @param {string} pagePath e.g. "/blog/cslb-bond-claim-solar-contractor-california"
 * @param {string} visibleText the page's visible text (HTML tags are tolerated)
 * @returns {{ about?: object[], mentions?: object[] }} empty object when nothing applies
 */
export function resolveSchemaEntities(data, pagePath, visibleText) {
  if (!data || !pagePath || !visibleText) return {};
  if (new RegExp(data.excludedPathPattern, "i").test(pagePath)) return {};
  const text = String(visibleText).replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
  const entities = data.entities || {};
  const visible = key => {
    const entity = entities[key];
    return Boolean(entity) && (entity.aliases || [entity.name]).some(alias => aliasAppears(alias, text));
  };

  const aboutKeys = [];
  for (const rule of data.aboutRules || []) {
    if (!new RegExp(rule.match, "i").test(pagePath)) continue;
    for (const key of rule.about) {
      if (!aboutKeys.includes(key) && visible(key)) aboutKeys.push(key);
    }
  }

  const mentionKeys = Object.keys(entities)
    .filter(key => !aboutKeys.includes(key) && !isCompany(entities[key]) && visible(key))
    .slice(0, data.maxMentions ?? 6);

  const result = {};
  if (aboutKeys.length) result.about = aboutKeys.map(key => toSchemaEntity(entities[key]));
  if (mentionKeys.length) result.mentions = mentionKeys.map(key => toSchemaEntity(entities[key]));
  return result;
}
