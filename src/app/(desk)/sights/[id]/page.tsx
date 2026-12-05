import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { PrintButton } from "@/components/print-button";
import { SightSheet } from "@/components/sight-sheet";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { deleteSight } from "@/server/sight-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "List" };

export default async function SightPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const sight = await prisma.sight.findUnique({ where: { id } });
  if (!sight) notFound();
  const owns = sight.userId === user.id;
  if (!owns && !can(user, "sights.read.all")) notFound();

  return (
    <div className="wrap narrow">
      <Flash saved={query.saved} error={query.error} extra={query.saved ? "The list is on the desk." : undefined} />
      <SightSheet sight={sight} />
      <div className="cluster" style={{ marginTop: "1rem" }}>
        <Link className="btn btn-ink" href={`/sights/${sight.id}/edit`}>
          Edit
        </Link>
        <PrintButton />
        <Link className="btn btn-ghost" href="/sights">
          All lists
        </Link>
      </div>
      {owns || can(user, "sights.write.all") ? (
        <form action={deleteSight} className="sheet" style={{ marginTop: "1rem" }}>
          <input type="hidden" name="id" value={sight.id} />
          <input type="hidden" name="desk" value="own" />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Remove this list from the desk.
          </label>
          <button className="btn btn-bad" type="submit">
            Remove list
          </button>
        </form>
      ) : null}
    </div>
  );
}
