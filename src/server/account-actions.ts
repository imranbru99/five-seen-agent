"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanEmail, cleanText, validEmail } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function saveProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const name = cleanText(formData.get("name"), 80);
  const phone = cleanText(formData.get("phone"), 40);
  const address = cleanText(formData.get("address"), 180);
  const email = cleanEmail(formData.get("email"));
  if (name.length < 2) return { error: "Enter your name." };
  if (!validEmail(email)) return { error: "Enter a valid email." };
  const clash = await prisma.user.findFirst({ where: { email, NOT: { id: actor.id } } });
  if (clash) return { error: "That email is already in use." };

  await prisma.user.update({ where: { id: actor.id }, data: { name, phone, address, email } });
  await writeAudit(actor.id, "profile.update", "User", actor.id, `Updated profile for ${email}.`);
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  redirect("/profile?saved=1");
}

export async function savePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const current = String(formData.get("current") || "");
  const next = String(formData.get("next") || "");
  if (next.length < 8 || next.length > 72) return { error: "Use a new password of 8 to 72 characters." };
  const user = await prisma.user.findUnique({ where: { id: actor.id } });
  if (!user) return { error: "Account not found." };
  const match = await bcrypt.compare(current, user.passwordHash);
  if (!match) return { error: "The current password does not match." };
  await prisma.user.update({ where: { id: actor.id }, data: { passwordHash: await bcrypt.hash(next, 10) } });
  await writeAudit(actor.id, "profile.password", "User", actor.id, "Changed the password.");
  redirect("/profile?saved=1");
}

export async function savePreferences(formData: FormData) {
  const actor = await requireUser();
  const notifyOnSeen = formData.get("notifyOnSeen") === "on";
  await prisma.user.update({ where: { id: actor.id }, data: { notifyOnSeen } });
  await writeAudit(actor.id, "profile.notify", "User", actor.id, `notifyOnSeen=${notifyOnSeen}.`);
  revalidatePath("/settings");
  revalidatePath("/dashboard");
  redirect("/settings?saved=1");
}

export async function markNotification(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const note = await prisma.notification.findUnique({ where: { id } });
  if (!note || note.userId !== actor.id) redirect("/notifications");
  await prisma.notification.update({ where: { id }, data: { read: true } });
  revalidatePath("/notifications");
  revalidatePath("/dashboard");
  redirect("/notifications?saved=1");
}

export async function markAllNotifications() {
  const actor = await requireUser();
  await prisma.notification.updateMany({ where: { userId: actor.id, read: false }, data: { read: true } });
  revalidatePath("/notifications");
  revalidatePath("/dashboard");
  redirect("/notifications?saved=1");
}
