"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Editor } from "@tinymce/tinymce-react";

export default function CreatePost() {
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = { title, author, content };
    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    router.push("/");
  };

  return (
    <div className="container mt-5">
      <h1>Create a Post</h1>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          className="form-control mb-3"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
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
          value={content}
          onEditorChange={(newValue: string) => setContent(newValue)}
        />
        <button className="btn btn-success mt-3">Publish</button>
      </form>
    </div>
  );
}