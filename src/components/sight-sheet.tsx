import Link from "next/link";
import { RuleSet } from "@/components/bits";
import { LINE_FIELDS } from "@/lib/copy";
import { prettyDate } from "@/lib/dates";
import type { SightRecord } from "@/lib/types";

export function SightSheet({ sight, showPerson = false }: { sight: SightRecord; showPerson?: boolean }) {
  return (
    <article className="sheet">
      <p className="kicker">{prettyDate(sight.seenOn)}</p>
      {showPerson && sight.user ? (
        <p className="fine">
          {sight.user.name} · {sight.user.email}
        </p>
      ) : null}
      <h2>Name five things you can see right now.</h2>
      <ol className="sample-rules">
        {LINE_FIELDS.map((line) => (
          <li key={line.key}>{sight[line.key] || "This line is blank."}</li>
        ))}
      </ol>
      <RuleSet />
      <p className={sight.filing ? "note-ok" : "note-wait"}>{sight.filing || "FIVE_SEEN has not filed this list yet."}</p>
      <p className="fine">Status {sight.status}</p>
    </article>
  );
}

export function SightTable({ sights, base }: { sights: SightRecord[]; base: string }) {
  if (!sights.length) return null;
  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr>
            <th>Date</th>
            <th>First line</th>
            <th>Filing</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sights.map((sight) => (
            <tr key={sight.id}>
              <td>
                <Link href={`${base}/${sight.id}`}>{prettyDate(sight.seenOn)}</Link>
                {sight.user ? <div className="fine">{sight.user.email}</div> : null}
              </td>
              <td>{sight.one || "This line is blank."}</td>
              <td>{sight.filing || "Waiting"}</td>
              <td>{sight.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
