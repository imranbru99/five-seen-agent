import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export const metadata = { title: "Charts" };

export default async function ChartsPage() {
  await requireStaff();
  const grouped = await prisma.sight.groupBy({ by: ["status"], _count: { _all: true } });
  const max = Math.max(1, ...grouped.map((row) => row._count._all));
  return (
    <div className="wrap narrow">
      <PageIntro kicker="Charts" title="How the lists are filed." lede="Counts only. The bars do not read the objects." />
      <div className="stack">
        {grouped.length ? (
          grouped.map((row) => (
            <article key={row.status} className="sheet">
              <h2>
                {row.status} · {row._count._all}
              </h2>
              <div className="bar" aria-hidden="true">
                <span style={{ width: `${Math.round((row._count._all / max) * 100)}%` }} />
              </div>
            </article>
          ))
        ) : (
          <p>No lists to count yet.</p>
        )}
      </div>
    </div>
  );
}
