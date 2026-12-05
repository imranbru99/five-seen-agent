import { parseDay, todayIso } from "@/lib/dates";
import { heldSight } from "@/lib/guard";

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, max);
}

export function cleanLine(value: string, max: number) {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("?") || value.includes(":")) {
    return "/dashboard";
  }
  return value;
}

export type SightInput = {
  seenOn: Date;
  one: string;
  two: string;
  three: string;
  four: string;
  five: string;
};

export function parseSight(
  formData: FormData,
): { ok: true; data: SightInput } | { ok: false; error: string } | { ok: false; care: true } {
  const raw = ["one", "two", "three", "four", "five"].map((key) => String(formData.get(key) || ""));
  if (heldSight(raw)) return { ok: false, care: true };

  const [one, two, three, four, five] = raw.map((line) => cleanLine(line, 240));
  const seenOn = parseDay(String(formData.get("seenOn") || ""));

  if (!seenOn) return { ok: false, error: "Enter the date for this list." };
  if (seenOn.toISOString().slice(0, 10) > todayIso()) {
    return { ok: false, error: "A list cannot be dated after today." };
  }
  if (![one, two, three, four, five].some((line) => line.length > 0)) {
    return { ok: false, error: "Write at least one thing you can see." };
  }

  return { ok: true, data: { seenOn, one, two, three, four, five } };
}
