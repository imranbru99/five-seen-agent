import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Export" };

export default async function AdminExportPage() {
  await requirePermission("export.sights");
  const count = await prisma.sight.count();
  return (
    <div className="wrap narrow">
      <PageIntro kicker="CSV" title="Every list on the install." lede={`${count} list${count === 1 ? "" : "s"}.`} />
      <p>The file uses the same columns as a personal export, with each person’s email in the second column.</p>
      <a className="btn btn-ink" href="/api/sights/export?scope=all">
        Download all lists
      </a>
    </div>
  );
}
