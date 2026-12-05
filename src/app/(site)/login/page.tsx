import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";

export const metadata = { title: "Sign in", description: "Sign in to the Five Seen daylight desk." };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const params = await searchParams;
  const next = params.next && params.next.startsWith("/") ? params.next : "/dashboard";
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Sign in" title="Return to your five lines." />
      <div className="sheet">
        <LoginForm next={next} />
      </div>
      <p>
        New here? <Link href="/register">Open a desk</Link>
      </p>
    </article>
  );
}
