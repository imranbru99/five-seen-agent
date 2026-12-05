import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";

export const metadata = { title: "Register", description: "Open a Five Seen desk and name five things you can see." };

export default function RegisterPage() {
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Register" title="Open a daylight desk." lede="You will get the member role. An admin can change roles later." />
      <div className="sheet">
        <RegisterForm />
      </div>
      <p>
        Already have a desk? <Link href="/login">Sign in</Link>
      </p>
    </article>
  );
}
