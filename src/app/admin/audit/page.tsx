import { PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Audit" };

export default async function AuditPage() {
  await requirePermission("audit.read");
  const rows = await prisma.auditLog.findMany({
    include: { actor: true },
    orderBy: { createdAt: "desc" },
    take: 80,
  });
  return (
    <div className="wrap">
      <PageIntro kicker="Audit" title="What the desk recorded." />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>Actor</th>
              <th>Action</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{prettyStamp(row.createdAt)}</td>
                <td>{row.actor?.email || "system"}</td>
                <td>
                  {row.action}
                  <div className="fine">
                    {row.entity}
                    {row.entityId ? ` · ${row.entityId}` : ""}
                  </div>
                </td>
                <td>{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
