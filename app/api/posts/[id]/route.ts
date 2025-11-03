import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const post = await prisma.post.findUnique({
    where: { id: Number(params.id) },
  });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  await prisma.post.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ message: "Deleted" });
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { title, content, author }: { title: string; content: string; author: string } =
    await req.json();
  const updatedPost = await prisma.post.update({
    where: { id: Number(params.id) },
    data: { title, content, author },
  });
  return NextResponse.json(updatedPost);
}
