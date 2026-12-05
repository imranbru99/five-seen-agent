import { PageIntro, RuleSet } from "@/components/bits";
import { ONLY_PROMPT } from "@/lib/copy";

export const metadata = {
  title: "The prompt",
  description: "The only prompt on Five Seen is: Name five things you can see right now.",
};

export default function PromptPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="The prompt" title={ONLY_PROMPT} />
      <p>That sentence is the whole assignment. The five lines under it are answers, not extra questions.</p>
      <RuleSet />
      <p>A useful answer is short and visible from where you are sitting. Lamp. Mug. Window. Shoe. Plant. The sample desk uses those five words for a finished list, and lamp, mug, window for a list that still has open lines.</p>
      <p>The desk will not ask you to recall a day, name a feeling, or explain what happened. If a line is empty, leave it empty.</p>
    </article>
  );
}
