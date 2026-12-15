export function aliasAppears(alias: string, text: string): boolean;
export function resolveSchemaEntities(
  data: unknown,
  pagePath: string,
  visibleText: string
): { about?: object[]; mentions?: object[] };
