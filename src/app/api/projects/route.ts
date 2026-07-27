import { NextRequest, NextResponse } from "next/server";
import {
  getAllProjects,
  readProjectsData,
  slugify,
  writeProjectsData,
} from "@/lib/projects";
import type { GalleryBlock, Project } from "@/lib/types";

function unauthorized() {
  return NextResponse.json({ ok: false, error: "No autorizado" }, { status: 401 });
}

function checkAuth(request: NextRequest) {
  const secret = process.env.ADMIN_SECRET || "gotcha";
  const header = request.headers.get("x-admin-secret");
  return header === secret;
}

export async function GET(request: NextRequest) {
  if (!checkAuth(request)) return unauthorized();
  const projects = await getAllProjects();
  return NextResponse.json({ ok: true, projects });
}

export async function POST(request: NextRequest) {
  if (!checkAuth(request)) return unauthorized();

  const body = (await request.json()) as Partial<Project>;
  const data = await readProjectsData();

  const title = String(body.title || "").trim();
  if (!title) {
    return NextResponse.json(
      { ok: false, error: "El título es obligatorio." },
      { status: 400 }
    );
  }

  const slug = slugify(String(body.slug || title));
  if (data.projects.some((p) => p.slug === slug)) {
    return NextResponse.json(
      { ok: false, error: "Ya existe un proyecto con ese slug." },
      { status: 400 }
    );
  }

  const project: Project = {
    id: slug,
    slug,
    title,
    subtitle: String(body.subtitle || "").trim(),
    coverImage: String(body.coverImage || "").trim(),
    heroImage: String(body.heroImage || body.coverImage || "").trim(),
    descriptionTitle: String(body.descriptionTitle || "").trim(),
    descriptionBody: String(body.descriptionBody || "").trim(),
    gallery: Array.isArray(body.gallery) ? (body.gallery as GalleryBlock[]) : [],
    order: Number(body.order ?? data.projects.length + 1),
    published: body.published !== false,
  };

  data.projects.push(project);
  await writeProjectsData(data);
  return NextResponse.json({ ok: true, project });
}

export async function PUT(request: NextRequest) {
  if (!checkAuth(request)) return unauthorized();

  const body = (await request.json()) as Project;
  const data = await readProjectsData();
  const index = data.projects.findIndex((p) => p.id === body.id);
  if (index < 0) {
    return NextResponse.json(
      { ok: false, error: "Proyecto no encontrado." },
      { status: 404 }
    );
  }

  data.projects[index] = {
    ...data.projects[index],
    ...body,
    slug: slugify(body.slug || body.title),
  };
  await writeProjectsData(data);
  return NextResponse.json({ ok: true, project: data.projects[index] });
}

export async function DELETE(request: NextRequest) {
  if (!checkAuth(request)) return unauthorized();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Falta id." }, { status: 400 });
  }

  const data = await readProjectsData();
  data.projects = data.projects.filter((p) => p.id !== id);
  await writeProjectsData(data);
  return NextResponse.json({ ok: true });
}
