import { PageIntro } from "@/components/bits";
import { publicBrand } from "@/lib/settings";

export const metadata = {
  title: "Features",
  description: "Five ruled lines, the FIVE_SEEN job, the seenEnabled flag, CSV, and a dark and light theme.",
};

const rows = [
  ["One prompt", "The form asks only: Name five things you can see right now."],
  ["Five ruled lines", "Daylight white paper, blue rules, and a dark theme that keeps the same five lines."],
  ["FIVE_SEEN", "Files “Five things are written.” when every line has words."],
  ["An open line", "If any line is blank, the job files “A line is still open.”"],
  ["seenEnabled", "Admins can turn filing off. The words stay. The sentence waits."],
  ["CSV", "Download your lists, or, with permission, every list on the install."],
  ["Roles", "ADMIN, STAFF, and USER. Staff cannot edit roles or delete people."],
  ["Care screen", "A list that names ending your life is not stored. The next screen shows three lines only."],
];

export default async function FeaturesPage() {
  const brand = await publicBrand();
  return (
    <article className="wrap">
      <PageIntro
        kicker="Features"
        title="What the daylight desk keeps."
        lede={`seenEnabled is ${brand.seenEnabled ? "on" : "off"} on ${brand.deskName}.`}
      />
      <div className="split">
        {rows.map(([title, body]) => (
          <article key={title} className="sheet">
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
