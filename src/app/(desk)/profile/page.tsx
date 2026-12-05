import { Flash, PageIntro } from "@/components/bits";
import { PasswordForm, ProfileForm } from "@/components/forms";
import { requireUser } from "@/server/session";

export const metadata = { title: "Profile" };

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const params = await searchParams;
  return (
    <div className="wrap narrow">
      <PageIntro kicker="Profile" title={user.name} lede={`${user.email} · ${user.role}`} />
      <Flash saved={params.saved} extra="Profile saved." />
      <div className="stack">
        <section className="sheet">
          <h2>Details</h2>
          <ProfileForm name={user.name} email={user.email} phone={user.phone} address={user.address} />
        </section>
        <section className="sheet">
          <h2>Password</h2>
          <PasswordForm />
        </section>
      </div>
    </div>
  );
}
