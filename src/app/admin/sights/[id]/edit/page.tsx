import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { SightForm } from "@/components/sight-form";
import { ONLY_PROMPT } from "@/lib/copy";
import { isoDate, todayIso } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit list" };

export default async function AdminEditSightPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("sights.write.all");
  const { id } = await params;
  const [sight, people] = await Promise.all([
    prisma.sight.findUnique({ where: { id } }),
    prisma.user.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, email: true } }),
  ]);
  if (!sight) notFound();
  return (
    <div className="wrap narrow">
      <PageIntro kicker="Edit" title={ONLY_PROMPT} />
      <div className="sheet">
        <SightForm
          desk="admin"
          today={todayIso()}
          people={people}
          sight={{
            id: sight.id,
            userId: sight.userId,
            seenOn: isoDate(sight.seenOn),
            one: sight.one,
            two: sight.two,
            three: sight.three,
            four: sight.four,
            five: sight.five,
          }}
        />
      </div>
    </div>
  );
}
