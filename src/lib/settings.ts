import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function seenEnabled() {
  return (await getSetting("seenEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, deskName, seenOn] = await Promise.all([
    getSetting("companyName", "Five Seen"),
    getSetting("supportEmail", "hello@fiveseen.test"),
    getSetting("deskName", "Daylight desk"),
    seenEnabled(),
  ]);
  return { companyName, supportEmail, deskName, seenEnabled: seenOn };
}
