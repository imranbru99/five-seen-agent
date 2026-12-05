import { PageIntro } from "@/components/bits";
import { PostForm } from "@/components/post-form";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New note" };

export default async function NewPostPage() {
  await requirePermission("blog.write");
  return (
    <div className="wrap narrow">
      <PageIntro kicker="Notes" title="Write a public note." />
      <div className="sheet">
        <PostForm />
      </div>
    </div>
  );
}
