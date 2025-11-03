"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Editor } from "@tinymce/tinymce-react";
import type { Post } from "@/types/post";

export default function EditPost() {
  const router = useRouter();
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      const res = await fetch(`/api/posts/${id}`);
      const data: Post = await res.json();
      setPost(data);
    };
    fetchPost();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!post) return;
    await fetch(`/api/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    });
    router.push("/");
  };

  if (!post) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h1>Edit Post</h1>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          value={post.title}
          onChange={(e) => setPost({ ...post, title: e.target.value })}
        />
        <input
          className="form-control mb-3"
          value={post.author}
          onChange={(e) => setPost({ ...post, author: e.target.value })}
        />
        <Editor
          apiKey="no-api-key"
          init={{
            height: 300,
            menubar: false,
            plugins: "link lists",
            toolbar:
              "undo redo | formatselect | bold italic | alignleft aligncenter alignright | bullist numlist outdent indent | link",
          }}
          value={post.content}
          onEditorChange={(v: string) => setPost({ ...post, content: v })}
        />
        <button className="btn btn-primary mt-3">Save Changes</button>
      </form>
    </div>
  );
}
