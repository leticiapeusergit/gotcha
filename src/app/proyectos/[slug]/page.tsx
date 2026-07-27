import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectGallery } from "@/components/ProjectGallery";
import { GrowImage, PageIntro, Reveal } from "@/components/motion";
import { getProjectBySlug, getPublishedProjects } from "@/lib/projects";
import styles from "./project.module.css";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Proyecto" };
  return { title: project.title };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project || !project.published) notFound();

  const projects = await getPublishedProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="page-shell">
      <Header active="proyectos" />

      <main>
        <PageIntro>
          <section data-intro className={styles.hero}>
            <GrowImage
              src={project.heroImage}
              alt={project.title}
              className={styles.heroMedia}
              growTo={1.22}
            />
          </section>
        </PageIntro>

        <Reveal y={36}>
          <section className={styles.copy}>
            <h1>{project.descriptionTitle}</h1>
            <p>{project.descriptionBody}</p>
          </section>
        </Reveal>

        <ProjectGallery blocks={project.gallery} />
      </main>

      <Reveal y={28}>
        <Footer
          leftAction={{ label: "Volver", href: "/" }}
          rightAction={{
            label: "Ver otros",
            href: `/proyectos/${next?.slug ?? "/"}`,
          }}
        />
      </Reveal>
    </div>
  );
}
