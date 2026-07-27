import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { PageIntro, Reveal } from "@/components/motion";
import { getPublishedProjects } from "@/lib/projects";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const projects = await getPublishedProjects();

  return (
    <div className="page-shell">
      <Header active="proyectos" />

      <main>
        <PageIntro>
          <section className={styles.hero}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              data-intro
              className={styles.heroLogo}
              src="/assets/logo-hero.svg"
              alt="GOTCHA"
              width={353}
              height={49}
            />
            <h1 data-intro className={styles.tagline}>
              La diferencia se ve a simple vista
            </h1>
            <a
              data-intro
              href="#proyectos"
              className={styles.scroll}
              aria-label="Ver proyectos"
            >
              <span className={styles.scrollRing}>
                <span className={styles.scrollArrow} />
              </span>
            </a>
          </section>
        </PageIntro>

        <section id="proyectos" className={styles.grid}>
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index % 2 === 0 ? 0 : 0.08} y={56}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </section>
      </main>

      <Reveal y={32}>
        <Footer
          leftAction={{ label: "Ver más", href: "#proyectos" }}
          rightAction={{ label: "Studio", href: "/studio" }}
        />
      </Reveal>
    </div>
  );
}
