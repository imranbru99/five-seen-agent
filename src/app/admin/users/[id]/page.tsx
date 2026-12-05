import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { UserForm } from "@/components/user-form";
import { prisma } from "@/lib/db";
import { deleteUser } from "@/server/admin-actions";
import { requireStaff } from "@/server/session";

export const metadata = { title: "Account" };

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const { id } = await params;
  const query = await searchParams;
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!user) notFound();
  return (
    <div className="wrap narrow">
      <PageIntro kicker={user.role.name} title={user.name} lede={user.email} />
      <Flash saved={query.saved} error={query.error} />
      <div className="sheet">
        <UserForm
          roles={roles}
          canEditRole={actor.role === "ADMIN"}
          user={{
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            address: user.address,
            roleId: user.roleId,
            active: user.active,
            notifyOnSeen: user.notifyOnSeen,
          }}
        />
      </div>
      {actor.role === "ADMIN" ? (
        <form action={deleteUser} className="sheet" style={{ marginTop: "1rem" }}>
          <input type="hidden" name="id" value={user.id} />
          <p>Deleting a person removes their lists. Staff cannot do this.</p>
          <label className="check">
            <input type="checkbox" name="confirm" />
            Delete this account.
          </label>
          <button className="btn btn-bad" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="fine">Staff accounts cannot edit roles or delete people.</p>
      )}
    </div>
  );
}
