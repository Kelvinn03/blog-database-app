"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import type { Post } from "@/types/post";

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [sortBy, setSortBy] = useState<string>("date-desc");

  useEffect(() => {
    const loadPosts = async () => {
      const res = await fetch("/api/posts");
      const data: Post[] = await res.json();
      setPosts(data);
    };
    loadPosts();
  }, []);

  const deletePost = async (id: number) => {
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    toast.success("🗑️ Post deleted!");
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const sortedPosts = [...posts].sort((a, b) => {
    if (sortBy === "title-asc") return a.title.localeCompare(b.title);
    if (sortBy === "title-desc") return b.title.localeCompare(a.title);
    if (sortBy === "date-asc")
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="container mt-5">
      <h1>📚 Blog Posts</h1>
      <Link href="/create" className="btn btn-primary mb-3">
        + New Post
      </Link>

      <select
        className="form-select w-auto mb-3"
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="date-desc">Newest First</option>
        <option value="date-asc">Oldest First</option>
        <option value="title-asc">Title A–Z</option>
        <option value="title-desc">Title Z–A</option>
      </select>

      {sortedPosts.map((post) => (
        <div key={post.id} className="card mb-3 p-3">
          <h4>{post.title}</h4>
          <small>By {post.author}</small>
          <p>{post.content.replace(/<[^>]+>/g, "").slice(0, 120)}...</p>
          <div className="mt-2">
            <Link
              href={`/post/${post.id}`}
              className="btn btn-sm btn-outline-info me-2"
            >
              View
            </Link>
            <Link
              href={`/edit/${post.id}`}
              className="btn btn-sm btn-outline-secondary me-2"
            >
              Edit
            </Link>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => deletePost(post.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      <ToastContainer position="bottom-right" />
    </div>
  );
}
