import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { savePlan } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Pricing admin" };

export default async function AdminPricingPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const params = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="wrap">
      <PageIntro kicker="Pricing" title="Labels for the three desks." lede="There is still no checkout." />
      <Flash saved={params.saved} error={params.error} />
      <div className="stack">
        {plans.map((plan) => (
          <form key={plan.id} action={savePlan} className="sheet fields">
            <input type="hidden" name="id" value={plan.id} />
            <div className="inline-fields">
              <label>
                Name
                <input name="name" defaultValue={plan.name} />
              </label>
              <label>
                Price
                <input name="price" defaultValue={plan.price} />
              </label>
              <label>
                Period
                <input name="period" defaultValue={plan.period} />
              </label>
              <label>
                Order
                <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
              </label>
            </div>
            <label>
              Description
              <textarea name="description" defaultValue={plan.description} />
            </label>
            <label>
              Features, one per line
              <textarea name="features" defaultValue={plan.features} />
            </label>
            <label className="check">
              <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
              Highlight on the public page
            </label>
            <button className="btn btn-ink" type="submit">
              Save {plan.name}
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}
