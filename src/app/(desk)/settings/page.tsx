import { Flash, PageIntro } from "@/components/bits";
import { seenEnabled } from "@/lib/settings";
import { savePreferences } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const params = await searchParams;
  const enabled = await seenEnabled();
  return (
    <div className="wrap narrow">
      <PageIntro kicker="Settings" title="Notices and the filing flag." />
      <Flash saved={params.saved} />
      <p className={enabled ? "note-ok" : "note-wait"}>seenEnabled is {enabled ? "on" : "off"}. The flag is changed from the admin settings page.</p>
      <form action={savePreferences} className="sheet fields">
        <label className="check">
          <input type="checkbox" name="notifyOnSeen" defaultChecked={user.notifyOnSeen} />
          Notify me when FIVE_SEEN files a sentence
        </label>
        <button className="btn btn-ink" type="submit">
          Save
        </button>
      </form>
    </div>
  );
}
