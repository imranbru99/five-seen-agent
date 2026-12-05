import { PageIntro } from "@/components/bits";
import { SightForm } from "@/components/sight-form";
import { ONLY_PROMPT } from "@/lib/copy";
import { todayIso } from "@/lib/dates";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";
import { redirect } from "next/navigation";

export const metadata = { title: "New list" };

export default async function NewSightPage() {
  const user = await requireUser();
  if (!can(user, "sights.write.own")) redirect("/forbidden");
  return (
    <div className="wrap narrow">
      <PageIntro kicker="New list" title={ONLY_PROMPT} />
      <div className="sheet">
        <SightForm desk="own" today={todayIso()} />
      </div>
    </div>
  );
}
