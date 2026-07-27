"use client";

import Link from "next/link";
import type { Project } from "@/lib/types";
import { GrowImage } from "@/components/motion";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/proyectos/${project.slug}`} className={styles.card}>
      <div className={styles.media}>
        <GrowImage
          src={project.coverImage}
          alt={project.title}
          className={styles.grow}
          growTo={1.14}
        />
      </div>
      <div className={styles.caption}>
        <p>
          {project.title}
          <span className={styles.sep}> — </span>
          {project.subtitle}
        </p>
      </div>
    </Link>
  );
}
