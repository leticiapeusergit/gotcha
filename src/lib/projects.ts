import { promises as fs } from "fs";
import path from "path";
import type { Project, ProjectsData } from "./types";

const dataPath = path.join(process.cwd(), "src/data/projects.json");

export async function readProjectsData(): Promise<ProjectsData> {
  const raw = await fs.readFile(dataPath, "utf8");
  return JSON.parse(raw) as ProjectsData;
}

export async function writeProjectsData(data: ProjectsData): Promise<void> {
  await fs.writeFile(dataPath, JSON.stringify(data, null, 2), "utf8");
}

export async function getPublishedProjects(): Promise<Project[]> {
  const data = await readProjectsData();
  return data.projects
    .filter((p) => p.published)
    .sort((a, b) => a.order - b.order);
}

export async function getAllProjects(): Promise<Project[]> {
  const data = await readProjectsData();
  return [...data.projects].sort((a, b) => a.order - b.order);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const data = await readProjectsData();
  return data.projects.find((p) => p.slug === slug);
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
