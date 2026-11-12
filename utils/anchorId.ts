const COMBINING_RE = /\p{M}/gu
const WHITESPACE_RE = /\s+/g
const NON_SLUG_RE = /[^a-z0-9-]/g

export function toAnchorId(label: string): string {
  return label
    .toLowerCase()
    .normalize('NFD')
    .replace(COMBINING_RE, '')
    .replace(WHITESPACE_RE, '-')
    .replace(NON_SLUG_RE, '')
}
