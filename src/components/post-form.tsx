"use client";

import { useActionState } from "react";
import { savePost } from "@/server/content-actions";

const empty = { error: "" };

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title || ""} required />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug || ""} />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} required />
      </label>
      <label>
        Body
        <textarea name="content" defaultValue={post?.content || ""} required style={{ minHeight: "16rem" }} />
      </label>
      <label>
        Author
        <input name="authorName" defaultValue={post?.authorName || "Imran Ahmed"} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post ? post.published : true} />
        Published
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving" : "Save post"}
      </button>
    </form>
  );
}
