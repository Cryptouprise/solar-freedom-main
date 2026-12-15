import type { PriorityCityContent } from './priorityCityContent';
/** Published state-law path for a state name, or null when that state has no published page. */
export function getStateLawPath(state:string):string|null;
export function renderPriorityCityBody(data:PriorityCityContent):string;
export function buildPriorityCitySchemas(data:PriorityCityContent,pagePath:string):object[];
/** General FAQ followed by the city's local questions; the exact list the FAQPage describes. */
export function priorityCityFaqItems(data:PriorityCityContent):Array<{q:string;a:string}>;
/** De-duplicated source URLs, local-question sources included. */
export function priorityCityCitations(data:PriorityCityContent):string[];
