import { PageIntro } from "@/components/bits";

export const metadata = { title: "Boundaries", description: "What Five Seen will not ask and will not add." };

export default function BoundariesPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Boundaries" title="One prompt. Five lines. Stop there." />
      <p>The desk will not ask about the past. It will not ask for a memory. It will not ask what happened. It will not coach trauma.</p>
      <p>It will not add a sixth line, a mood score, or a second prompt. A blank line stays blank until you write a thing you can see. FIVE_SEEN then files “A line is still open.”</p>
      <p>The care screen, when it appears, shows only: You matter. Contact local emergency services. US 988.</p>
    </article>
  );
}
