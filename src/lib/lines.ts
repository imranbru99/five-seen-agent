import { FULL_SENTENCE, OPEN_SENTENCE } from "@/lib/copy";

export function filingFor(lines: string[]) {
  const ready = lines.length === 5 && lines.every((line) => line.trim().length > 0);
  if (ready) return { status: "FIVE_SEEN", filing: FULL_SENTENCE };
  return { status: "LINE_OPEN", filing: OPEN_SENTENCE };
}
