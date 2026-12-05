import Link from "next/link";
import { RuleMark, RuleSet } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";

export default function NotFound() {
  return (
    <main id="main" className="wrap narrow" style={{ paddingTop: "2rem" }}>
      <div className="cluster">
        <Link href="/" className="brand">
          <RuleMark />
          Five Seen
        </Link>
        <ThemeToggle />
      </div>
      <h1>This page is not on the desk</h1>
      <RuleSet />
      <p>The address does not match a public page, a list, or an admin screen.</p>
      <Link className="btn btn-ink" href="/">
        Back home
      </Link>
    </main>
  );
}
