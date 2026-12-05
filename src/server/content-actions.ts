"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { cleanEmail, cleanText, slugify, validEmail } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export async function savePost(_prev: { error: string }, formData: FormData): Promise<{ error: string }> {
  const actor = await requirePermission("blog.write");
  const id = String(formData.get("id") || "");
  const title = cleanText(formData.get("title"), 140);
  const excerpt = cleanText(formData.get("excerpt"), 280);
  const content = String(formData.get("content") || "").trim().slice(0, 12000);
  const authorName = cleanText(formData.get("authorName"), 80) || "Five Seen";
  const published = formData.get("published") === "on";
  const slugInput = cleanText(formData.get("slug"), 80);
  const slug = slugify(slugInput || title);
  if (title.length < 4 || excerpt.length < 8 || content.length < 40) {
    return { error: "The title, excerpt, and body each need a few words." };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return { error: "Use a slug made of letters, numbers, and hyphens." };

  if (id) {
    const clash = await prisma.blogPost.findFirst({ where: { slug, NOT: { id } } });
    if (clash) return { error: "That slug is already used." };
    await prisma.blogPost.update({
      where: { id },
      data: { title, excerpt, content, authorName, published, slug },
    });
    await writeAudit(actor.id, "blog.update", "BlogPost", id, `Updated ${slug}.`);
  } else {
    const clash = await prisma.blogPost.findUnique({ where: { slug } });
    if (clash) return { error: "That slug is already used." };
    const created = await prisma.blogPost.create({
      data: { title, excerpt, content, authorName, published, slug },
    });
    await writeAudit(actor.id, "blog.create", "BlogPost", created.id, `Created ${slug}.`);
    revalidatePath("/blog");
    revalidatePath("/admin/blog");
    redirect(`/admin/blog/${created.id}?saved=1`);
  }

  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin/blog");
  redirect(`/admin/blog/${id}?saved=1`);
}

export async function savePlan(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 60);
  const price = cleanText(formData.get("price"), 40);
  const period = cleanText(formData.get("period"), 40);
  const description = cleanText(formData.get("description"), 280);
  const features = String(formData.get("features") || "").trim().slice(0, 800);
  const highlighted = formData.get("highlighted") === "on";
  const sortOrder = Number(formData.get("sortOrder") || 0);
  if (name.length < 2 || price.length < 1 || description.length < 8) redirect("/admin/pricing?error=price");
  await prisma.pricingPlan.update({
    where: { id },
    data: { name, price, period, description, features, highlighted, sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0 },
  });
  await writeAudit(actor.id, "pricing.update", "PricingPlan", id, `Updated ${name}.`);
  revalidatePath("/pricing");
  revalidatePath("/admin/pricing");
  redirect("/admin/pricing?saved=1");
}

export async function saveTestimonial(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const role = cleanText(formData.get("role"), 80);
  const quote = cleanText(formData.get("quote"), 400);
  const published = formData.get("published") === "on";
  const sortOrder = Number(formData.get("sortOrder") || 0);
  if (name.length < 2 || quote.length < 8) redirect("/admin/testimonials?error=quote");
  await prisma.testimonial.update({
    where: { id },
    data: { name, role, quote, published, sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0 },
  });
  await writeAudit(actor.id, "note.update", "Testimonial", id, `Updated the room note from ${name}.`);
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=1");
}

export async function saveMediaNote(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const note = cleanText(formData.get("note"), 240);
  const name = cleanText(formData.get("name"), 80);
  if (name.length < 2) redirect("/admin/media?error=name");
  await prisma.mediaAsset.update({ where: { id }, data: { note, name } });
  await writeAudit(actor.id, "media.update", "MediaAsset", id, `Updated the register note for ${name}.`);
  revalidatePath("/admin/media");
  redirect("/admin/media?saved=1");
}

export async function markMessage(formData: FormData) {
  const actor = await requirePermission("messages.read");
  const id = String(formData.get("id") || "");
  const handled = formData.get("handled") === "on";
  const row = await prisma.contactMessage.findUnique({ where: { id } });
  if (!row) redirect("/admin/contacts");
  if (!validEmail(cleanEmail(row.email))) redirect(`/admin/contacts/${id}`);
  await prisma.contactMessage.update({ where: { id }, data: { handled } });
  await writeAudit(actor.id, "message.update", "ContactMessage", id, handled ? "Marked handled." : "Marked open.");
  revalidatePath("/admin/contacts");
  redirect(`/admin/contacts/${id}?saved=1`);
}
