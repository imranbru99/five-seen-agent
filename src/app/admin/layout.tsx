import { headers } from "next/headers";
import { AdminFrame } from "@/components/shells";
import { requireStaff } from "@/server/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();
  const path = (await headers()).get("x-pathname") || "";
  return (
    <AdminFrame user={user} path={path}>
      {children}
    </AdminFrame>
  );
}
