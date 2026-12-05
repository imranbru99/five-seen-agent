import { PageIntro } from "@/components/bits";
import { seenEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Guide" };

export default async function GuidePage() {
  await requireUser();
  const enabled = await seenEnabled();
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Guide" title="How a list is filed." lede={`seenEnabled is ${enabled ? "on" : "off"} right now.`} />
      <p>The only prompt is “Name five things you can see right now.” Write one visible thing on each ruled line.</p>
      <p>FIVE_SEEN files “Five things are written.” when all five lines are non-empty. Otherwise it files “A line is still open.”</p>
      <p>When seenEnabled is off, the job records a skip and does not change the filed sentence. An admin turns the flag back on from settings, then runs jobs again.</p>
      <p>If a line is about ending your life, the list is not stored. You will see only: You matter. Contact local emergency services. US 988.</p>
    </article>
  );
}
