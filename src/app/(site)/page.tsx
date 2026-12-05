import Link from "next/link";
import { RuleSet } from "@/components/bits";
import { ONLY_PROMPT } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { publicBrand } from "@/lib/settings";

export default async function HomePage() {
  const [brand, notes, plans] = await Promise.all([
    publicBrand(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);
  const sample = ["lamp", "mug", "window", "shoe", "plant"];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: brand.companyName,
    applicationCategory: "LifestyleApplication",
    description: ONLY_PROMPT,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <div>
          <p className="kicker">{brand.deskName}</p>
          <h1>Five ruled lines. Daylight white.</h1>
          <p className="lede">{ONLY_PROMPT}</p>
          <div className="cluster">
            <Link className="btn btn-ink" href="/register">
              Open a desk
            </Link>
            <Link className="btn btn-line" href="/prompt">
              Read the only prompt
            </Link>
          </div>
        </div>
        <div className="sample-sheet" aria-label="Sample list">
          <p className="kicker">A finished sample</p>
          <ol className="sample-rules">
            {sample.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p className="note-ok">Five things are written.</p>
        </div>
      </section>
      <RuleSet />
      <section className="split">
        <article className="sheet">
          <h2>One sentence from the job</h2>
          <p>
            When all five lines have words, FIVE_SEEN files “Five things are written.” If any line is still blank, it files “A
            line is still open.”
          </p>
        </article>
        <article className="sheet">
          <h2>seenEnabled</h2>
          <p>
            The {brand.deskName} flag seenEnabled is {brand.seenEnabled ? "on" : "off"}. When it is off, FIVE_SEEN skips the
            sentence and leaves the words already saved.
          </p>
        </article>
        <article className="sheet">
          <h2>What this desk will not ask</h2>
          <p>It will not ask about the past, a memory, or what happened. It will not coach trauma. The prompt stays the one sentence above.</p>
        </article>
      </section>
      <section style={{ marginTop: "1.4rem" }}>
        <h2>Room notes</h2>
        <div className="split">
          {notes.map((note) => (
            <blockquote key={note.id} className="sheet">
              <p>{note.quote}</p>
              <p className="fine">
                {note.name} · {note.role}
              </p>
            </blockquote>
          ))}
        </div>
      </section>
      <section style={{ marginTop: "1.4rem" }}>
        <h2>On this install</h2>
        <div className="split">
          {plans.map((plan) => (
            <article key={plan.id} className="sheet">
              <p className="kicker">{plan.price}</p>
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
            </article>
          ))}
        </div>
        <p>
          <Link href="/pricing">See the three desks</Link>
        </p>
      </section>
    </div>
  );
}
