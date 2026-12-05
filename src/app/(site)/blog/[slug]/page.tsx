import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RuleSet } from "@/components/bits";
import { prettyDate } from "@/lib/dates";
import { prisma } from "@/lib/db";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Notes" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  return (
    <article className="wrap narrow">
      <header className="page-intro">
        <p className="kicker">
          {prettyDate(post.publishedAt)} · {post.authorName}
        </p>
        <h1>{post.title}</h1>
        <p className="lede">{post.excerpt}</p>
        <RuleSet />
      </header>
      {post.content.split(/\n\n+/).map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      <p>
        <Link href="/blog">All notes</Link>
      </p>
    </article>
  );
}
