import { PageIntro } from "@/components/bits";
import { ONLY_PROMPT } from "@/lib/copy";

export const metadata = {
  title: "About",
  description: "Five Seen is a daylight desk that asks you to name five things you can see right now.",
};

export default function AboutPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="About" title="A desk for what is in the room." lede={ONLY_PROMPT} />
      <p>
        Five Seen is a private writing desk on daylight-white paper. The page shows five ruled lines and nothing else to answer.
        You name objects that are actually in view: a lamp, a mug, a window, a shoe, a plant.
      </p>
      <p>
        When the list is saved, the FIVE_SEEN job files one sentence. A complete list files “Five things are written.” A list with
        a blank line files “A line is still open.” The flag seenEnabled can pause that filing without erasing the words already
        saved.
      </p>
      <p>
        The desk does not ask about the past, a memory, or what happened. It does not coach trauma. It does not score the list
        or add a second prompt. Accounts are ADMIN, STAFF, and USER. Staff can help with lists and the queue. Staff cannot edit
        roles or delete people.
      </p>
      <p>There is no checkout, no file upload, no outbound email, and no live model on this install.</p>
    </article>
  );
}
