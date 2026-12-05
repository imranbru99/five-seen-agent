import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "How it works",
  description: "Save five ruled lines. FIVE_SEEN files one sentence when seenEnabled is on.",
};

export default function HowPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="How it works" title="Look up. Write the line. Let the job file." />
      <ol className="prompt-list">
        <li>
          <strong>Open a list</strong>
          The date is today unless you choose an earlier day. The only sentence on the form is “Name five things you can see right
          now.”
        </li>
        <li>
          <strong>Fill the ruled lines</strong>
          Each line holds one thing in view. A blank line is allowed. The desk still keeps the list.
        </li>
        <li>
          <strong>FIVE_SEEN files a sentence</strong>
          Saving enqueues FIVE_SEEN. The admin overview and the jobs page both have a button that runs due work. The same worker
          runs from npm run jobs. If seenEnabled is on and every line has words, the job files “Five things are written.”
          Otherwise it files “A line is still open.”
        </li>
      </ol>
      <p>You can print a list, download a CSV, and switch the page between daylight and dark ink.</p>
    </article>
  );
}
