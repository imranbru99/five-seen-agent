import { PageIntro } from "@/components/bits";

export const metadata = { title: "Disclaimer", description: "Five Seen is a writing desk, not medical care." };

export default function DisclaimerPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Disclaimer" title="A list of what you can see." />
      <p>Five Seen is not a clinic, a crisis service, or a treatment. It does not interpret the objects you name and it does not coach trauma.</p>
      <p>If a line contains kill myself, suicide, want to die, or end my life, the list is not stored. The screen shows only these lines:</p>
      <p>You matter.</p>
      <p>Contact local emergency services.</p>
      <p>US 988.</p>
    </article>
  );
}
