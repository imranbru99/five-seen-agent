import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveTestimonial } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Room notes" };

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const params = await searchParams;
  const notes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="wrap">
      <PageIntro kicker="Room notes" title="Short quotes on the home page." />
      <Flash saved={params.saved} error={params.error} />
      <div className="stack">
        {notes.map((note) => (
          <form key={note.id} action={saveTestimonial} className="sheet fields">
            <input type="hidden" name="id" value={note.id} />
            <div className="inline-fields">
              <label>
                Name
                <input name="name" defaultValue={note.name} />
              </label>
              <label>
                Role
                <input name="role" defaultValue={note.role} />
              </label>
              <label>
                Order
                <input name="sortOrder" type="number" defaultValue={note.sortOrder} />
              </label>
            </div>
            <label>
              Quote
              <textarea name="quote" defaultValue={note.quote} />
            </label>
            <label className="check">
              <input type="checkbox" name="published" defaultChecked={note.published} />
              Published
            </label>
            <button className="btn btn-ink" type="submit">
              Save note
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}
