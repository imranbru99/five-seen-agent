import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { isoDate, lastSeven, prettyDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Week" };

export default async function WeekPage() {
  const user = await requireUser();
  const days = lastSeven();
  const sights = await prisma.sight.findMany({
    where: { userId: user.id, seenOn: { gte: days[0], lte: days[6] } },
    orderBy: { seenOn: "asc" },
  });
  return (
    <div className="wrap">
      <PageIntro kicker="Week" title="Seven dates." lede="A day with no list is simply a day you did not look up and write." />
      <div className="stack">
        {days.map((day) => {
          const iso = isoDate(day);
          const rows = sights.filter((sight) => isoDate(sight.seenOn) === iso);
          return (
            <section key={iso} className="sheet">
              <h2>{prettyDate(day)}</h2>
              {rows.length ? (
                <ul>
                  {rows.map((sight) => (
                    <li key={sight.id}>
                      <Link href={`/sights/${sight.id}`}>{sight.filing || sight.one || "Open list"}</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="fine">No list.</p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
