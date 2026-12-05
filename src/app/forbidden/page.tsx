import Link from "next/link";
import { RuleMark, RuleSet } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata = { title: "Closed" };

export default function ForbiddenPage() {
  return (
    <main id="main" className="wrap narrow" style={{ paddingTop: "2rem" }}>
      <div className="cluster">
        <Link href="/" className="brand">
          <RuleMark />
          Five Seen
        </Link>
        <ThemeToggle />
      </div>
      <h1>This desk is closed to that account</h1>
      <RuleSet />
      <p>The signed-in role cannot open this screen. A member desk is at the lists. An admin or staff desk is behind the admin door.</p>
      <div className="cluster">
        <Link className="btn btn-ink" href="/dashboard">
          My lists
        </Link>
        <Link className="btn btn-line" href="/">
          Home
        </Link>
      </div>
    </main>
  );
}
