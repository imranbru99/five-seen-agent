import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { isoDate, monthCells, monthKey, monthLabel, parseMonth, shiftMonth } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Calendar" };

const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const user = await requireUser();
  const params = await searchParams;
  const { year, month } = parseMonth(params.month);
  const cells = monthCells(year, month);
  const start = new Date(Date.UTC(year, month - 1, 1));
  const end = new Date(Date.UTC(year, month, 0));
  const sights = await prisma.sight.findMany({
    where: { userId: user.id, seenOn: { gte: start, lte: end } },
  });
  const counts = new Map<string, number>();
  for (const sight of sights) {
    const key = isoDate(sight.seenOn);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  return (
    <div className="wrap">
      <PageIntro kicker="Calendar" title={monthLabel(year, month)} lede="Each number is a count of lists, not a grade." />
      <div className="cluster">
        <Link className="btn btn-line" href={`/calendar?month=${monthKey(prev.year, prev.month)}`}>
          Previous
        </Link>
        <Link className="btn btn-line" href={`/calendar?month=${monthKey(next.year, next.month)}`}>
          Next
        </Link>
      </div>
      <div className="month" style={{ marginTop: "1rem" }}>
        {names.map((name) => (
          <div key={name} className="day-name">
            {name}
          </div>
        ))}
        {cells.map((cell, index) =>
          cell ? (
            <Link key={cell.iso} className="day-cell" href={`/sights?on=${cell.iso}`}>
              <strong>{cell.label}</strong>
              <span className="fine">{counts.get(cell.iso) ? `${counts.get(cell.iso)} list${counts.get(cell.iso) === 1 ? "" : "s"}` : ""}</span>
            </Link>
          ) : (
            <div key={`pad-${index}`} className="day-cell pad" />
          ),
        )}
      </div>
    </div>
  );
}
