import { RuleSet } from "@/components/bits";

export default function Loading() {
  return (
    <main id="main" className="wrap narrow" style={{ paddingTop: "2rem" }}>
      <p className="kicker">Five Seen</p>
      <h1>Opening the desk</h1>
      <RuleSet />
      <p>The page is fetching the lines already saved.</p>
    </main>
  );
}
