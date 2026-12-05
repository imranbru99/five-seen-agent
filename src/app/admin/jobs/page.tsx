import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { enqueueSeen, processJobs } from "@/server/admin-actions";
import { requireStaff } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; processed?: string; completed?: string; failed?: string }>;
}) {
  await requireStaff();
  const params = await searchParams;
  const [jobs, sights] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } }),
    prisma.sight.findMany({ include: { user: true }, orderBy: { updatedAt: "desc" }, take: 30 }),
  ]);
  const extra =
    params.processed !== undefined
      ? `Processed ${params.processed}. Completed ${params.completed}. Failed ${params.failed}.`
      : undefined;
  return (
    <div className="wrap">
      <PageIntro kicker="Jobs" title="FIVE_SEEN queue." lede="The same worker runs from this button and from npm run jobs." />
      <Flash saved={params.saved} error={params.error} extra={extra} />
      <form action={processJobs}>
        <button className="btn btn-ink" type="submit">
          Run due jobs
        </button>
      </form>
      <form action={enqueueSeen} className="sheet fields" style={{ marginTop: "1rem" }}>
        <label>
          Enqueue a list
          <select name="sightId" required>
            {sights.map((sight) => (
              <option key={sight.id} value={sight.id}>
                {sight.user.email} · {sight.filing || sight.status}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-line" type="submit">
          Enqueue FIVE_SEEN
        </button>
      </form>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{prettyStamp(job.createdAt)}</Link>
                </td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.result || job.lastError || "Waiting"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
