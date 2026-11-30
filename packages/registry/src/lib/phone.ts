/** Consumer mobile and geographic numbers. Validation concerns shape only. */
export function normalizePhone(input: string): string | null {
  const compact = input.trim().replace(/[ ().-]/g, "");
  const national = compact.startsWith("+84")
    ? compact.slice(3)
    : compact.startsWith("0")
      ? compact.slice(1)
      : "";
  if (!/^(?:[35789]\d{8}|2\d{9})$/.test(national)) return null;
  return "+84" + national;
}

/** Preserve partial prefixes and invalid input so a caller can show useful feedback. */
export function formatPhone(input: string): string {
  const compact = input.trim().replace(/[ ().-]/g, "");
  if (!/^(?:0\d*|\+84\d*)$/.test(compact)) return input;
  const international = compact.startsWith("+");
  const national = compact.slice(international ? 3 : 1);
  const fixedLine = national.startsWith("2");
  const first = fixedLine && /^(24|28)/.test(national) ? 2 : 3;
  const second = fixedLine && first === 2 ? 4 : 3;
  const groups = [
    national.slice(0, first),
    national.slice(first, first + second),
    national.slice(first + second),
  ].filter(Boolean);
  if (international) return ["+84", ...groups].join(" ");
  return "0" + groups.join(" ");
}
