import { PageIntro } from "@/components/bits";
import { SightForm } from "@/components/sight-form";
import { ONLY_PROMPT } from "@/lib/copy";
import { todayIso } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New list" };

export default async function AdminNewSightPage() {
  await requirePermission("sights.write.all");
  const people = await prisma.user.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, email: true } });
  return (
    <div className="wrap narrow">
      <PageIntro kicker="New list" title={ONLY_PROMPT} />
      <div className="sheet">
        <SightForm desk="admin" today={todayIso()} people={people} />
      </div>
    </div>
  );
}
