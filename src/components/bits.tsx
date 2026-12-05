import Link from "next/link";
import { flashes } from "@/lib/format";

export function SkipLink() {
  return (
    <a className="skip-link" href="#main">
      Skip to content
    </a>
  );
}

export function RuleMark() {
  return (
    <span className="rule-mark" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

export function RuleSet() {
  return (
    <div className="rule-set" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header className="page-intro">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
      <RuleSet />
    </header>
  );
}

export function Flash({ error, saved, extra }: { error?: string; saved?: string; extra?: string }) {
  if (error) {
    return (
      <p className="note-bad" role="alert">
        {flashes[error] || "The desk could not save that."}
      </p>
    );
  }
  if (saved) return <p className="note-ok">{extra || "Saved."}</p>;
  return null;
}

export function EmptyState({ title, body, href, action }: { title: string; body: string; href?: string; action?: string }) {
  return (
    <div className="sheet">
      <h2>{title}</h2>
      <p>{body}</p>
      {href && action ? (
        <Link className="btn btn-ink" href={href}>
          {action}
        </Link>
      ) : null}
    </div>
  );
}
