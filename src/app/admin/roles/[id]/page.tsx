import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveRole } from "@/server/admin-actions";
import { requireStaff } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const { id } = await params;
  const query = await searchParams;
  const [role, permissions] = await Promise.all([
    prisma.role.findUnique({ where: { id }, include: { permissions: true } }),
    prisma.permission.findMany({ orderBy: { key: "asc" } }),
  ]);
  if (!role) notFound();
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  const admin = actor.role === "ADMIN";
  return (
    <div className="wrap narrow">
      <PageIntro
        kicker="Role"
        title={role.name}
        lede={admin ? "Admins can change the description and the permissions." : "Staff can read this role. Staff cannot edit it."}
      />
      <Flash saved={query.saved} error={query.error} />
      <form action={saveRole} className="sheet fields">
        <input type="hidden" name="id" value={role.id} />
        <label>
          Description
          <textarea name="description" defaultValue={role.description} disabled={!admin} />
        </label>
        <fieldset className="stack">
          <legend>Permissions</legend>
          {permissions.map((permission) => (
            <label key={permission.id} className="check">
              <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} disabled={!admin} />
              <span>
                {permission.name}
                <span className="fine"> {permission.description}</span>
              </span>
            </label>
          ))}
        </fieldset>
        {admin ? (
          <button className="btn btn-ink" type="submit">
            Save role
          </button>
        ) : null}
      </form>
    </div>
  );
}
