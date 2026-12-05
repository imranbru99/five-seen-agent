import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const count = await prisma.sight.count({ where: { userId: user.id } });
  return (
    <div className="wrap narrow">
      <PageIntro kicker="CSV" title="Download your lists." lede={`${count} list${count === 1 ? "" : "s"} on this desk.`} />
      <p>Columns: seen_on, email, one, two, three, four, five, filing, status.</p>
      <a className="btn btn-ink" href="/api/sights/export">
        Download CSV
      </a>
    </div>
  );
}
