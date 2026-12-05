import Link from "next/link";
import { EmptyState, Flash, PageIntro } from "@/components/bits";
import { SightTable } from "@/components/sight-sheet";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export const metadata = { title: "All lists" };

export default async function AdminSightsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; saved?: string; error?: string }>;
}) {
  await requireStaff();
  const params = await searchParams;
  const q = (params.q || "").trim();
  const sights = await prisma.sight.findMany({
    where: q
      ? {
          OR: [
            { one: { contains: q } },
            { two: { contains: q } },
            { three: { contains: q } },
            { four: { contains: q } },
            { five: { contains: q } },
            { filing: { contains: q } },
            { user: { email: { contains: q } } },
          ],
        }
      : {},
    include: { user: true },
    orderBy: [{ seenOn: "desc" }, { createdAt: "desc" }],
  });
  return (
    <div className="wrap">
      <PageIntro kicker="Lists" title="Every list on the install." />
      <Flash saved={params.saved} error={params.error} />
      <form className="cluster" method="get">
        <label className="field" style={{ minWidth: "16rem" }}>
          Search
          <input name="q" defaultValue={q} />
        </label>
        <button className="btn btn-line" type="submit">
          Find
        </button>
        <Link className="btn btn-ink" href="/admin/sights/new">
          New list
        </Link>
      </form>
      {sights.length ? (
        <SightTable sights={sights} base="/admin/sights" />
      ) : (
        <EmptyState title="No lists" body="The sample desk seeds two lists for the member account." href="/admin/sights/new" action="New list" />
      )}
    </div>
  );
}
