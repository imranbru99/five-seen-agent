"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { enqueueFiveSeen, processDueJobs } from "@/lib/jobs";
import { can } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { parseSight } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refreshSights() {
  revalidatePath("/dashboard");
  revalidatePath("/sights");
  revalidatePath("/week");
  revalidatePath("/calendar");
  revalidatePath("/admin");
  revalidatePath("/admin/sights");
  revalidatePath("/admin/charts");
  revalidatePath("/admin/jobs");
}

export async function saveSight(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const parsed = parseSight(formData);
  if (!parsed.ok) {
    if ("care" in parsed) {
      await writeAudit(actor.id, "seen.hold", "Sight", null, "A list was not stored.");
      redirect("/matter");
    }
    return { error: parsed.error };
  }

  const id = String(formData.get("id") || "");
  const desk = formData.get("desk") === "admin" ? "admin" : "own";
  let ownerId = actor.id;
  if (desk === "admin") {
    if (!can(actor, "sights.write.all")) return { error: "You cannot write lists for another person." };
    const requested = String(formData.get("userId") || "");
    const owner = await prisma.user.findUnique({ where: { id: requested } });
    if (!owner) return { error: "Choose a person for this list." };
    ownerId = owner.id;
  } else if (!can(actor, "sights.write.own")) {
    return { error: "You cannot edit lists on this desk." };
  }

  const data = {
    userId: ownerId,
    seenOn: parsed.data.seenOn,
    one: parsed.data.one,
    two: parsed.data.two,
    three: parsed.data.three,
    four: parsed.data.four,
    five: parsed.data.five,
    filing: "",
    status: "pending",
  };

  let sightId = id;
  if (id) {
    const existing = await prisma.sight.findUnique({ where: { id } });
    if (!existing) return { error: "That list is not on the desk." };
    const owns = existing.userId === actor.id && can(actor, "sights.write.own");
    const wide = can(actor, "sights.write.all");
    if (!owns && !wide) return { error: "You cannot edit that list." };
    if (desk !== "admin") data.userId = existing.userId;
    await prisma.sight.update({ where: { id }, data });
    await writeAudit(actor.id, "sight.update", "Sight", id, `Updated a list dated ${isoDate(parsed.data.seenOn)}.`);
  } else {
    const created = await prisma.sight.create({ data });
    sightId = created.id;
    await writeAudit(actor.id, "sight.create", "Sight", sightId, `Saved a list dated ${isoDate(parsed.data.seenOn)}.`);
  }

  await enqueueFiveSeen(sightId, actor.id);
  await processDueJobs();
  refreshSights();
  redirect(desk === "admin" ? `/admin/sights/${sightId}?saved=1` : `/sights/${sightId}?saved=1`);
}

export async function deleteSight(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const desk = formData.get("desk") === "admin" ? "admin" : "own";
  const back = desk === "admin" ? `/admin/sights/${id}` : `/sights/${id}`;
  if (formData.get("confirm") !== "on") redirect(`${back}?error=confirm`);
  const existing = await prisma.sight.findUnique({ where: { id } });
  if (!existing) redirect(desk === "admin" ? "/admin/sights" : "/sights");
  const owns = existing.userId === actor.id && can(actor, "sights.write.own");
  const wide = can(actor, "sights.write.all");
  if (!owns && !wide) redirect("/forbidden");
  await prisma.sight.delete({ where: { id } });
  await writeAudit(actor.id, "sight.delete", "Sight", id, "Removed a list.");
  refreshSights();
  redirect(desk === "admin" ? "/admin/sights?saved=1" : "/sights?saved=1");
}
