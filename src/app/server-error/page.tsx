import Link from "next/link";
import { RuleMark, RuleSet } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata = { title: "Desk trouble" };

export default function ServerErrorPage() {
  return (
    <main id="main" className="wrap narrow" style={{ paddingTop: "2rem" }}>
      <div className="cluster">
        <Link href="/" className="brand">
          <RuleMark />
          Five Seen
        </Link>
        <ThemeToggle />
      </div>
      <h1>The desk could not finish that request</h1>
      <RuleSet />
      <p>Use this page when a server action fails before a list is filed. Retry from the desk. Lists that were already stored stay stored.</p>
      <div className="cluster">
        <Link className="btn btn-ink" href="/dashboard">
          Return to the desk
        </Link>
        <Link className="btn btn-line" href="/contact">
          Write to the desk
        </Link>
      </div>
    </main>
  );
}
