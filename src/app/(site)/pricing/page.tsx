import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata = {
  title: "Pricing",
  description: "Three desks on this Five Seen install. Each is $0. There is no checkout.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="wrap">
      <PageIntro kicker="Pricing" title="Three desks. No checkout." lede="Prices on this install are labels, not a payment form." />
      <div className="split">
        {plans.map((plan) => (
          <article key={plan.id} className="sheet">
            <p className="kicker">{plan.highlighted ? "House" : "Desk"}</p>
            <h2>{plan.name}</h2>
            <p>
              {plan.price} · {plan.period}
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </article>
  );
}
