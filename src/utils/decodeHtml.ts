const namedEntities: Record<string, string> = {
  amp: '&',
  apos: "'",
  gt: '>',
  lt: '<',
  nbsp: '\u00a0',
  quot: '"',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  eacute: 'é',
  egrave: 'è',
  euml: 'ë',
  aacute: 'á',
  agrave: 'à',
  ouml: 'ö',
  uuml: 'ü',
  iacute: 'í',
  oacute: 'ó',
  ccedil: 'ç',
};

/** Decodes named and numeric HTML character references without browser APIs. */
export function decodeHtml(value: string): string {
  return value.replace(/&(#(?:x[\da-f]+|\d+)|[a-z][a-z\d]+);/gi, (entity, reference: string) => {
    if (reference[0] !== '#') {
      return namedEntities[reference.toLowerCase()] ?? entity;
    }

    const isHex = reference[1]?.toLowerCase() === 'x';
    const codePoint = Number.parseInt(reference.slice(isHex ? 2 : 1), isHex ? 16 : 10);
    if (!Number.isFinite(codePoint) || codePoint < 0 || codePoint > 0x10ffff) {
      return '\ufffd';
    }

    try {
      return String.fromCodePoint(codePoint);
    } catch {
      return '\ufffd';
    }
  });
}
