import { Flash, PageIntro } from "@/components/bits";
import { prettyStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { markAllNotifications, markNotification } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NoticesPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const params = await searchParams;
  const notes = await prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 50 });
  return (
    <div className="wrap narrow">
      <PageIntro kicker="Notices" title="Sentences the desk filed." lede="A notice repeats the filing sentence. It does not repeat the five lines." />
      <Flash saved={params.saved} />
      {notes.some((note) => !note.read) ? (
        <form action={markAllNotifications}>
          <button className="btn btn-line" type="submit">
            Mark all read
          </button>
        </form>
      ) : null}
      <div className="stack" style={{ marginTop: "1rem" }}>
        {notes.length ? (
          notes.map((note) => (
            <article key={note.id} className="sheet">
              <p className="kicker">
                {prettyStamp(note.createdAt)}
                {note.read ? " · read" : " · new"}
              </p>
              <h2>{note.title}</h2>
              <p>{note.body}</p>
              {!note.read ? (
                <form action={markNotification}>
                  <input type="hidden" name="id" value={note.id} />
                  <button className="btn btn-ghost" type="submit">
                    Mark read
                  </button>
                </form>
              ) : null}
            </article>
          ))
        ) : (
          <p>No notices yet. They appear after FIVE_SEEN files a list, if you left notices on.</p>
        )}
      </div>
    </div>
  );
}
