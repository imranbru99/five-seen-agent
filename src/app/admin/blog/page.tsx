import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prettyDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export const metadata = { title: "Notes admin" };

export default async function AdminBlogPage() {
  await requireStaff();
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="wrap">
      <PageIntro kicker="Notes" title="Posts on the public desk." />
      <Link className="btn btn-ink" href="/admin/blog/new">
        New post
      </Link>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Title</th>
              <th>Published</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>
                  <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
                </td>
                <td>{post.published ? "Yes" : "Draft"}</td>
                <td>{prettyDate(post.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
