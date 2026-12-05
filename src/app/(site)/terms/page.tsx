import { PageIntro } from "@/components/bits";

export const metadata = { title: "Terms", description: "Terms for using the Five Seen daylight desk." };

export default function TermsPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Terms" title="Use the desk for the one prompt." />
      <p>Five Seen is a private list of things you can see. You keep the words you type, except when a line names ending your life. In that case the list is not stored and the care screen is the whole reply.</p>
      <p>Admins may run jobs, edit the notes, and change the seenEnabled flag. Staff may help with lists and the queue. Staff cannot edit roles or delete people. Members edit their own lists.</p>
      <p>The pricing page describes desks on this install. It is not an offer to sell software and it does not open a checkout.</p>
    </article>
  );
}
