export const PRODUCT = "Five Seen";

export const ONLY_PROMPT = "Name five things you can see right now.";

export const BLURB =
  "A daylight-white desk with five ruled lines. Name five things you can see right now. FIVE_SEEN files one sentence.";

export const FULL_SENTENCE = "Five things are written.";

export const OPEN_SENTENCE = "A line is still open.";

export const LINE_FIELDS = [
  { key: "one", label: "Line 1" },
  { key: "two", label: "Line 2" },
  { key: "three", label: "Line 3" },
  { key: "four", label: "Line 4" },
  { key: "five", label: "Line 5" },
] as const;

export const siteNav = [
  ["/prompt", "The prompt"],
  ["/practice", "Practice"],
  ["/how-it-works", "How it works"],
  ["/blog", "Notes"],
  ["/pricing", "Pricing"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export const deskNav = [
  ["/dashboard", "Desk"],
  ["/sights", "Lists"],
  ["/week", "Week"],
  ["/calendar", "Calendar"],
  ["/guide", "Guide"],
  ["/export", "CSV"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Settings"],
] as const;

export const adminNav = [
  ["/admin", "Overview"],
  ["/admin/sights", "Lists"],
  ["/admin/users", "People"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/jobs", "Jobs"],
  ["/admin/blog", "Notes"],
  ["/admin/contacts", "Messages"],
  ["/admin/charts", "Charts"],
  ["/admin/pricing", "Pricing"],
  ["/admin/testimonials", "Room notes"],
  ["/admin/media", "Media"],
  ["/admin/export", "CSV"],
  ["/admin/notifications", "Notices"],
  ["/admin/audit", "Audit"],
  ["/admin/settings", "Settings"],
] as const;

export function navCurrent(path: string, href: string) {
  if (href === "/admin" || href === "/dashboard" || href === "/sights") return path === href;
  return path === href || path.startsWith(`${href}/`);
}
