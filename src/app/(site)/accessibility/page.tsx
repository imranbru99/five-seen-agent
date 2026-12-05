import { PageIntro } from "@/components/bits";

export const metadata = { title: "Accessibility", description: "Keyboard, contrast, and the dark and light toggle on Five Seen." };

export default function AccessibilityPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Accessibility" title="Ruled lines you can read." />
      <p>The body type is Atkinson Hyperlegible. Headings use Fraunces. A skip link jumps to the main content. Buttons and links show a visible focus ring.</p>
      <p>The dark and light toggle is in the header and stores the choice in this browser. The five rules are decorative and hidden from assistive tech. Each input on a list has a visible label: Line 1 through Line 5.</p>
      <p>Daylight white is the default paper. Dark mode keeps the same five rules in a paler blue so the lines remain visible.</p>
    </article>
  );
}
