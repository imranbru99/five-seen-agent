import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveMediaNote } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media" };

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const params = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="wrap">
      <PageIntro kicker="Media" title="The brand register." lede="These marks are drawn by the app. There is no upload." />
      <Flash saved={params.saved} error={params.error} />
      <div className="stack">
        {assets.map((asset) => (
          <form key={asset.id} action={saveMediaNote} className="sheet fields">
            <input type="hidden" name="id" value={asset.id} />
            <p className="fine">
              {asset.path} · {asset.mime}
            </p>
            <label>
              Name
              <input name="name" defaultValue={asset.name} />
            </label>
            <label>
              Note
              <textarea name="note" defaultValue={asset.note} />
            </label>
            <button className="btn btn-ink" type="submit">
              Save register note
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}
