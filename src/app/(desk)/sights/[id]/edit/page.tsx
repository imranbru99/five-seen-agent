import { notFound, redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { SightForm } from "@/components/sight-form";
import { ONLY_PROMPT } from "@/lib/copy";
import { isoDate, todayIso } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Edit list" };

export default async function EditSightPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const sight = await prisma.sight.findUnique({ where: { id } });
  if (!sight) notFound();
  const owns = sight.userId === user.id && can(user, "sights.write.own");
  if (!owns && !can(user, "sights.write.all")) redirect("/forbidden");
  return (
    <div className="wrap narrow">
      <PageIntro kicker="Edit" title={ONLY_PROMPT} />
      <div className="sheet">
        <SightForm
          desk="own"
          today={todayIso()}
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
