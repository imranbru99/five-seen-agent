import { PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const notes = await prisma.notification.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
    take: 80,
  });
  return (
    <div className="wrap">
      <PageIntro kicker="Notices" title="Filing sentences across accounts." />
      <div className="stack">
        {notes.length ? (
          notes.map((note) => (
            <article key={note.id} className="sheet">
              <p className="kicker">
                {prettyStamp(note.createdAt)} · {note.user.email}
              </p>
              <h2>{note.title}</h2>
              <p>{note.body}</p>
            </article>
          ))
        ) : (
          <p>No notices yet.</p>
        )}
      </div>
    </div>
  );
}
