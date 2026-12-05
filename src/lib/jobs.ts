import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { filingFor } from "@/lib/lines";
import { seenEnabled } from "@/lib/settings";

export function parseSeenPayload(payload: string) {
  let parsed: { sightId?: string };
  try {
    parsed = JSON.parse(payload) as { sightId?: string };
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed.sightId || typeof parsed.sightId !== "string") {
    throw new Error("Job payload is missing sightId.");
  }
  return { sightId: parsed.sightId };
}

export async function applyFiveSeen(sightId: string, actorId: string | null) {
  const sight = await prisma.sight.findUnique({ where: { id: sightId }, include: { user: true } });
  if (!sight) throw new Error("That list is no longer on the desk.");

  if (!(await seenEnabled())) {
    const detail = `Skipped the list for ${sight.user.email} because seenEnabled is off.`;
    await writeAudit(actorId, "seen.skip", "Sight", sightId, detail);
    return detail;
  }

  const filed = filingFor([sight.one, sight.two, sight.three, sight.four, sight.five]);
  await prisma.sight.update({
    where: { id: sightId },
    data: { status: filed.status, filing: filed.filing },
  });

  const detail = `FIVE_SEEN filed "${filed.filing}" for ${sight.user.email}.`;
  await writeAudit(actorId, "seen.file", "Sight", sightId, detail);

  if (sight.user.notifyOnSeen && sight.user.active) {
    await prisma.notification.create({
      data: {
        userId: sight.userId,
        title: filed.filing,
        body: filed.filing,
      },
    });
  }

  return detail;
}

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== "FIVE_SEEN") {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseSeenPayload(payload);
  return applyFiveSeen(parsed.sightId, actorId);
}

export async function enqueueFiveSeen(sightId: string, createdById: string | null) {
  const pending = await prisma.job.findMany({
    where: { type: "FIVE_SEEN", status: "pending" },
    select: { id: true, payload: true },
  });
  const duplicate = pending.some((job) => {
    try {
      const parsed = JSON.parse(job.payload) as { sightId?: string };
      return parsed.sightId === sightId;
    } catch {
      return false;
    }
  });
  if (duplicate) return null;

  return prisma.job.create({
    data: {
      type: "FIVE_SEEN",
      payload: JSON.stringify({ sightId }),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
