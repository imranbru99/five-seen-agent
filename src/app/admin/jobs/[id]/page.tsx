import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireStaff();
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <div className="wrap narrow">
      <PageIntro kicker={job.type} title={job.status} lede={prettyStamp(job.createdAt)} />
      <Flash saved={query.saved} extra="The job is queued." />
      <article className="sheet">
        <p>Attempts: {job.attempts}</p>
        <p>Payload: {job.payload}</p>
        <p>Result: {job.result || "None yet."}</p>
        {job.lastError ? <p className="note-bad">{job.lastError}</p> : null}
        <p className="fine">Queued by {job.createdBy?.email || "the seed"}.</p>
      </article>
      <p>
        <Link href="/admin/jobs">Back to the queue</Link>
      </p>
    </div>
  );
}
