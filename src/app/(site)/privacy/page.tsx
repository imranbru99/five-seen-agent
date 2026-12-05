import { PageIntro } from "@/components/bits";

export const metadata = { title: "Privacy", description: "How Five Seen stores lists, sessions, and contact notes." };

export default function PrivacyPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Privacy" title="Lists stay on this install." />
      <p>A list stores the date, five lines, the filing sentence, and the account that wrote it. Passwords are hashed with bcrypt. The session is an HS256 JWT in an httpOnly cookie named fiveseen_session.</p>
      <p>Staff and admins who hold the matching permission can read lists across accounts. A member sees their own lists. CSV export follows the same split.</p>
      <p>If a line contains kill myself, suicide, want to die, or end my life, the list is not stored. The audit records that a list was held back, without copying the line.</p>
      <p>Contact notes stay in the database. This install does not send email, does not take payment, and does not upload files.</p>
    </article>
  );
}
