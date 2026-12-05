import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "FAQ",
  description: "Answers about the only prompt, FIVE_SEEN, seenEnabled, and the care screen.",
};

const faqs = [
  ["What is the only prompt?", "Name five things you can see right now."],
  ["What does FIVE_SEEN file?", "“Five things are written.” when all five lines are non-empty. Otherwise “A line is still open.”"],
  ["What is seenEnabled?", "A desk flag. When it is off, FIVE_SEEN does not file a sentence. The words you already typed remain."],
  ["Can staff delete an account?", "No. Staff cannot edit roles or delete people. Those actions check the role on the server."],
  [
    "What if a line is about ending my life?",
    "If it contains kill myself, suicide, want to die, or end my life, Five Seen does not store the list. The page shows only: You matter. Contact local emergency services. US 988.",
  ],
  ["Does the desk ask about the past?", "No. It does not ask about a memory, or about what happened, and it does not coach trauma."],
  ["Is there a payment form?", "No. Pricing labels on this install are $0 and there is no checkout."],
];

export default function FaqPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="FAQ" title="Short answers." />
      <div className="stack">
        {faqs.map(([q, a]) => (
          <section key={q} className="sheet">
            <h2>{q}</h2>
            <p>{a}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
