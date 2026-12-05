import Link from "next/link";
import { EmptyState, Flash, PageIntro } from "@/components/bits";
import { SightTable } from "@/components/sight-sheet";
import { parseDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Lists" };

export default async function SightsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; on?: string; saved?: string; error?: string }>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const q = (params.q || "").trim();
  const on = params.on ? parseDay(params.on) : null;
  const sights = await prisma.sight.findMany({
    where: {
      userId: user.id,
      ...(on ? { seenOn: on } : {}),
      ...(q
        ? {
            OR: [
              { one: { contains: q } },
              { two: { contains: q } },
              { three: { contains: q } },
              { four: { contains: q } },
              { five: { contains: q } },
              { filing: { contains: q } },
            ],
          }
        : {}),
    },
    orderBy: [{ seenOn: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="wrap">
      <PageIntro kicker="Lists" title="Your five lines." />
      <Flash saved={params.saved} error={params.error} />
      <form className="cluster" method="get">
        <label className="field" style={{ minWidth: "16rem" }}>
          Search
          <input name="q" defaultValue={q} />
        </label>
        <button className="btn btn-line" type="submit">
          Find
        </button>
        <Link className="btn btn-ink" href="/sights/new">
          New list
        </Link>
      </form>
      {sights.length ? (
        <SightTable sights={sights} base="/sights" />
      ) : (
        <EmptyState
          title="No lists in this view"
          body="Name something you can see, even if the later lines are still blank."
          href="/sights/new"
          action="New list"
        />
      )}
    </div>
  );
}
