#!/usr/bin/env python3
"""Check each governed FAQ mapping, rather than counting matches across a file."""
from pathlib import Path
p = Path(__file__).resolve().parents[1] / 'server/cityMarketAccuracy.test.ts'
s = p.read_text()
old = '''    // Both halves of every pair pass through governance.
    const governed = source.match(/suppressUnverifiedFirstPartyClaims\\(item\\.[qa]\\)\\.trim\\(\\)/g) ?? [];
    expect(governed).toHaveLength(2);'''
new = '''    // Check the actual localFaq mapping, not the whole file. A whole-file
    // count failed when the shared source added a second governed mapping.
    const localMapping = source.match(/const governedLocalFaq = ([\\s\\S]*?)\\n  \\}\\)\\);/)?.[1];
    expect(localMapping).toBeDefined();
    expect(localMapping).toContain('q: suppressUnverifiedFirstPartyClaims(item.q).trim()');
    expect(localMapping).toContain('a: suppressUnverifiedFirstPartyClaims(item.a).trim()');
    const sharedMapping = source.match(/const sharedCityFaq = ([\\s\\S]*?)\\n  const governedCityFaq/)?.[1];
    expect(sharedMapping).toBeDefined();
    expect(sharedMapping).toContain('q: suppressUnverifiedFirstPartyClaims(item.q).trim()');
    expect(sharedMapping).toContain('a: suppressUnverifiedFirstPartyClaims(item.a).trim()');'''
assert s.count(old) == 1, 'Exact old assertion not found'
p.write_text(s.replace(old, new, 1))
print('Scoped both governance assertions; neither source can compensate for the other.')
