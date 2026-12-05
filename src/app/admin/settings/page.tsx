import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function AdminSettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("settings.write");
  const params = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return (
    <div className="wrap narrow">
      <PageIntro kicker="Settings" title="Desk name and seenEnabled." />
      <Flash saved={params.saved} error={params.error} />
      <form action={saveSettings} className="sheet fields">
        <label>
          Company name
          <input name="companyName" defaultValue={map.companyName || "Five Seen"} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={map.supportEmail || "hello@fiveseen.test"} />
        </label>
        <label>
          Desk name
          <input name="deskName" defaultValue={map.deskName || "Daylight desk"} />
        </label>
        <label className="check">
          <input type="checkbox" name="seenEnabled" defaultChecked={(map.seenEnabled || "true") === "true"} />
          seenEnabled
        </label>
        <button className="btn btn-ink" type="submit">
          Save settings
        </button>
      </form>
    </div>
  );
}
