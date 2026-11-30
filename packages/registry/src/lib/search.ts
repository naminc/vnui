export function normalizeVietnamese(input: string) {
  return input
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();
}
export function matchRanges(
  text: string,
  query: string,
  fuzzy = false,
): [number, number][] {
  const q = Array.from(normalizeVietnamese(query.trim()));
  if (!q.length) return [];
  const chars: string[] = [],
    bounds: [number, number][] = [];
  for (const m of text.matchAll(/\P{M}\p{M}*|\p{M}+/gu)) {
    for (const c of normalizeVietnamese(m[0])) {
      chars.push(c);
      bounds.push([m.index, m.index + m[0].length]);
    }
  }
  const out: [number, number][] = [];
  let start = -1;
  for (let i = 0; i <= chars.length - q.length; i++) {
    if (q.every((v, j) => v === chars[i + j])) {
      out.push([bounds[i][0], bounds[i + q.length - 1][1]]);
      i += q.length - 1;
    }
  }
  if (out.length || !fuzzy) return out;
  for (const c of q) {
    start = chars.indexOf(c, start + 1);
    if (start < 0) return [];
    out.push(bounds[start]);
  }
  return out;
}
