import { NextResponse } from "next/server";
import { sightsCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const scope = new URL(request.url).searchParams.get("scope");
  const all = scope === "all";
  if (all && !can(user, "export.sights")) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const sights = await prisma.sight.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: true },
    orderBy: [{ seenOn: "desc" }, { createdAt: "desc" }],
  });
  const csv = sightsCsv(
    sights.map((sight) => ({
      seenOn: isoDate(sight.seenOn),
      email: sight.user.email,
      one: sight.one,
      two: sight.two,
      three: sight.three,
      four: sight.four,
      five: sight.five,
      filing: sight.filing,
      status: sight.status,
    })),
  );

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="five-seen-lists.csv"',
    },
  });
}
