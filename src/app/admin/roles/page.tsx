import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireStaff();
  const params = await searchParams;
  const roles = await prisma.role.findMany({ include: { _count: { select: { users: true, permissions: true } } }, orderBy: { name: "asc" } });
  return (
    <div className="wrap">
      <PageIntro kicker="Roles" title="ADMIN, STAFF, and USER." lede="Staff can read roles. Only an admin can change them." />
      <Flash error={params.error} />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Role</th>
              <th>People</th>
              <th>Permissions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>
                  <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                  <div className="fine">{role.description}</div>
                </td>
                <td>{role._count.users}</td>
                <td>{role._count.permissions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
