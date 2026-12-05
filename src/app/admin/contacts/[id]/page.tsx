import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { markMessage } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("messages.read");
  const { id } = await params;
  const query = await searchParams;
  const row = await prisma.contactMessage.findUnique({ where: { id } });
  if (!row) notFound();
  return (
    <div className="wrap narrow">
      <PageIntro kicker={prettyStamp(row.createdAt)} title={row.subject} lede={`${row.name} · ${row.email}`} />
      <Flash saved={query.saved} />
      <article className="sheet">
        <p>{row.message}</p>
      </article>
      <form action={markMessage} className="sheet fields" style={{ marginTop: "1rem" }}>
        <input type="hidden" name="id" value={row.id} />
        <label className="check">
          <input type="checkbox" name="handled" defaultChecked={row.handled} />
          Mark handled
        </label>
        <button className="btn btn-ink" type="submit">
          Save
        </button>
      </form>
      <p>
        <Link href="/admin/contacts">All messages</Link>
      </p>
    </div>
  );
}
