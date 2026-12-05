export function csvEscape(value: string | number | boolean | null | undefined) {
  const text = value == null ? "" : String(value);
  if (/[",\r\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

export function toCsv(rows: Array<Array<string | number | boolean | null | undefined>>) {
  return rows.map((row) => row.map((cell) => csvEscape(cell)).join(",")).join("\r\n");
}

export function sightsCsv(
  rows: Array<{
    seenOn: string;
    email: string;
    one: string;
    two: string;
    three: string;
    four: string;
    five: string;
    filing: string;
    status: string;
  }>,
) {
  return toCsv([
    ["seen_on", "email", "one", "two", "three", "four", "five", "filing", "status"],
    ...rows.map((row) => [row.seenOn, row.email, row.one, row.two, row.three, row.four, row.five, row.filing, row.status]),
  ]);
}
