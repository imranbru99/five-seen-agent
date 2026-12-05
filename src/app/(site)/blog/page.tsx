import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prettyDate } from "@/lib/dates";
import { prisma } from "@/lib/db";

export const metadata = {
  title: "Notes",
  description: "Public notes about the five ruled lines and the sentence FIVE_SEEN files.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <article className="wrap">
      <PageIntro kicker="Notes" title="Writing about the ruled lines." />
      <div className="stack">
        {posts.map((post) => (
          <article key={post.id} className="sheet">
            <p className="kicker">
              {prettyDate(post.publishedAt)} · {post.authorName}
            </p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
