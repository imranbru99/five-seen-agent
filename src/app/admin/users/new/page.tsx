import { PageIntro } from "@/components/bits";
import { UserForm } from "@/components/user-form";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New account" };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="wrap narrow">
      <PageIntro
        kicker="People"
        title="Create an account."
        lede={actor.role === "ADMIN" ? "Choose any role." : "Staff can create member accounts. Staff cannot assign another role."}
      />
      <div className="sheet">
        <UserForm roles={roles} canEditRole={actor.role === "ADMIN"} />
      </div>
    </div>
  );
}
