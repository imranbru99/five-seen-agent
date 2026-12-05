import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { seenEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Desk" };

export default async function DashboardPage() {
  const user = await requireUser();
  const [enabled, full, open, pending, latest] = await Promise.all([
    seenEnabled(),
    prisma.sight.count({ where: { userId: user.id, status: "FIVE_SEEN" } }),
    prisma.sight.count({ where: { userId: user.id, status: "LINE_OPEN" } }),
    prisma.sight.count({ where: { userId: user.id, status: "pending" } }),
    prisma.sight.findFirst({ where: { userId: user.id }, orderBy: { updatedAt: "desc" } }),
  ]);

  return (
    <div className="wrap">
      <PageIntro kicker="Desk" title={`Hello, ${user.name}.`} lede="One prompt. Five ruled lines. One filed sentence." />
      <p className={enabled ? "note-ok" : "note-wait"}>seenEnabled is {enabled ? "on" : "off"}.</p>
      <div className="stat-grid">
        <article className="sheet stat">
          <span className="fine">FIVE_SEEN</span>
          <strong>{full}</strong>
        </article>
        <article className="sheet stat">
          <span className="fine">Open lines</span>
          <strong>{open}</strong>
        </article>
        <article className="sheet stat">
          <span className="fine">Waiting to file</span>
          <strong>{pending}</strong>
        </article>
      </div>
      <div className="cluster" style={{ marginTop: "1rem" }}>
        <Link className="btn btn-ink" href="/sights/new">
          New list
        </Link>
        <Link className="btn btn-line" href="/sights">
          All lists
        </Link>
        <Link className="btn btn-ghost" href="/guide">
          Read the guide
        </Link>
      </div>
      {latest ? (
        <article className="sheet" style={{ marginTop: "1rem" }}>
          <p className="kicker">Latest filing</p>
          <p>{latest.filing || "FIVE_SEEN has not filed this list yet."}</p>
          <Link href={`/sights/${latest.id}`}>Open the list</Link>
        </article>
      ) : (
        <p>No list yet. The first line can be a lamp.</p>
      )}
    </div>
  );
}
