import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "You matter" },
  robots: { index: false, follow: false },
};

export default function MatterPage() {
  return (
    <main className="matter">
      <p>You matter.</p>
      <p>Contact local emergency services.</p>
      <p>US 988.</p>
    </main>
  );
}
