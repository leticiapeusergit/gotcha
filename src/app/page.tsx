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
              <span className={styles.scrollRing} aria-hidden>
                <svg
                  width="28"
                  height="24"
                  viewBox="0 0 32 27"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_scroll_eye)">
                    <path
                      d="M16.0085 18.4225C13.3031 18.4225 11.1318 16.2348 11.1318 13.5087C11.1318 10.7827 13.3031 8.59488 16.0085 8.59488C18.714 8.59488 20.8852 10.7827 20.8852 13.5087C20.8852 16.2348 18.714 18.4225 16.0085 18.4225Z"
                      stroke="currentColor"
                      strokeWidth="1.13086"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M15.9919 26.5659C10.4604 26.5659 5.15289 23.2842 1.37906 17.3113C0.775937 16.3389 0.414062 14.9672 0.414062 13.5087C0.414062 12.0502 0.758704 10.6611 1.37906 9.70611C5.17012 3.71575 10.4604 0.434082 15.9919 0.434082C21.5234 0.434082 26.8309 3.71575 30.6047 9.68874C31.2078 10.6611 31.5697 12.0328 31.5697 13.4913C31.5697 14.9498 31.225 16.3389 30.6047 17.2939C26.8309 23.2669 21.5234 26.5486 15.9919 26.5486V26.5659Z"
                      stroke="currentColor"
                      strokeWidth="1.13086"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_scroll_eye">
                      <rect width="32" height="27" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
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
