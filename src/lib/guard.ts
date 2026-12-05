const PHRASES = ["kill myself", "suicide", "want to die", "end my life"];

export function heldLine(value: string) {
  const text = value.toLowerCase().replace(/\s+/g, " ");
  return PHRASES.some((phrase) => text.includes(phrase));
}

export function heldSight(lines: string[]) {
  return lines.some((line) => heldLine(line));
}
