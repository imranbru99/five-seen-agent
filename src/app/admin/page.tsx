import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { seenEnabled } from "@/lib/settings";
import { processJobs } from "@/server/admin-actions";
import { requireStaff } from "@/server/session";

export const metadata = { title: "Admin" };

export default async function AdminHome() {
  await requireStaff();
  const [enabled, people, sights, full, open, pendingJobs, messages] = await Promise.all([
    seenEnabled(),
    prisma.user.count(),
    prisma.sight.count(),
    prisma.sight.count({ where: { status: "FIVE_SEEN" } }),
    prisma.sight.count({ where: { status: "LINE_OPEN" } }),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count({ where: { handled: false } }),
  ]);
  return (
    <div className="wrap">
      <PageIntro kicker="Admin" title="The daylight desk." lede={`seenEnabled is ${enabled ? "on" : "off"}.`} />
      <div className="stat-grid">
        {[
          ["People", people],
          ["Lists", sights],
          ["FIVE_SEEN", full],
          ["Open lines", open],
          ["Jobs waiting", pendingJobs],
          ["Open messages", messages],
        ].map(([label, value]) => (
          <article key={String(label)} className="sheet stat">
            <span className="fine">{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
      <div className="cluster" style={{ marginTop: "1rem" }}>
        <form action={processJobs}>
          <button className="btn btn-ink" type="submit">
            Run due jobs
          </button>
        </form>
        <Link className="btn btn-line" href="/admin/jobs">
          Job queue
        </Link>
        <Link className="btn btn-ghost" href="/admin/settings">
          seenEnabled
        </Link>
      </div>
    </div>
  );
}
