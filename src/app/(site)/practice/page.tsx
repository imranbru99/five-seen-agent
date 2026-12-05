import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "Practice",
  description: "A short practice for naming five visible things on the daylight desk.",
};

export default function PracticePage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Practice" title="Stay with the room you are in." />
      <p>Sit where you can see ordinary objects. Read the prompt once: name five things you can see right now.</p>
      <ol className="prompt-list">
        <li>
          <strong>Line 1</strong>
          Name the nearest object. If it is a lamp, write lamp.
        </li>
        <li>
          <strong>Line 2</strong>
          Name something you could pick up. A mug is enough.
        </li>
        <li>
          <strong>Line 3</strong>
          Name an opening in the room, such as a window.
        </li>
        <li>
          <strong>Line 4 and line 5</strong>
          Name two more things still in view. If you only have three, stop. The job will say a line is still open.
        </li>
      </ol>
      <p>Do not turn the lines into a story. Do not go back to an earlier room. The list is for this view, on this date.</p>
    </article>
  );
}
