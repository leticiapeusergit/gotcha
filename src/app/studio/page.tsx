import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LiftText } from "@/components/LiftButton";
import { PageIntro, Reveal } from "@/components/motion";
import styles from "./studio.module.css";

export const metadata: Metadata = {
  title: "Studio",
};

const services = [
  {
    title: ["Estrategia", "Concepto"],
    items: [
      "Estrategia de marca",
      "Concepto creativo",
      "Dirección de arte",
      "Naming",
      "Campañas integrales",
    ],
  },
  {
    title: ["Diseño", "Identidad"],
    items: [
      "Branding integral",
      "Packaging",
      "Diseño digital",
      "Web y UX",
      "Ilustración",
    ],
  },
  {
    title: ["Producción", "Motion"],
    items: [
      "Producción de fotos y film",
      "Arquigrafía",
      "Redes y contenidos",
      "Editorial e institucionales",
      "Motion graphics",
    ],
  },
];

export default function StudioPage() {
  return (
    <div className="page-shell">
      <Header active="studio" />

      <main className={styles.main}>
        <PageIntro>
          <section className={styles.section}>
            <h1 data-intro className={styles.heading}>
              Sobre
              <br />
              nosotros
            </h1>
            <div data-intro className={styles.copy}>
              <p>
                <strong>Gotcha</strong>
                <sup>©</sup> es un estudio creativo integral con sede en Córdoba,
                Argentina. Llevamos más de 20 años transformando marcas en
                experiencias memorables. Desde el consumo masivo hasta la gestión
                pública, desde nuevas marcas hasta candidatos políticos: cada
                proyecto es una oportunidad de hacer algo que no existía antes.
              </p>
              <p>
                Nacimos en agencias grandes. Crecimos en empresas exigentes. Hoy
                somos el estudio que las agencias contratan cuando necesitan lo
                mejor. No creemos en la creatividad por la creatividad. Creemos en
                la idea que resuelve, en el diseño que vende y en la campaña que se
                queda.
              </p>
            </div>
          </section>
        </PageIntro>

        <Reveal y={40}>
          <section className={styles.section}>
            <h2 className={styles.heading}>
              Lo que
              <br />
              hacemos
            </h2>
            <div className={styles.services}>
              {services.map((service, index) => (
                <Reveal
                  key={service.title.join("/")}
                  delay={index * 0.1}
                  y={28}
                  className={styles.service}
                >
                  <h3>
                    <span>{service.title[0]}</span>
                    <span className={styles.slash}> / </span>
                    <span>{service.title[1]}</span>
                    <span className={styles.chevron} aria-hidden />
                  </h3>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <span className={styles.serviceLine} aria-hidden />
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal y={40}>
          <section className={styles.section}>
            <h2 className={styles.heading}>Dirección</h2>
            <div className={styles.direction}>
              <p>
                GotchaStudio © está dirigido por Cristian Godoy, fundador, director
                creativo y de arte. Con más de 20 años de experiencia en agencias
                top y empresas líderes, ha trabajado en productos de consumo
                masivo, servicios corporativos, empresas de gestión pública y
                campañas políticas. Ganador de numerosos Premios FEPIS.
              </p>

              <div className={styles.profile}>
                <div className={styles.portrait}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/cristian.jpg" alt="Cristian Godoy" />
                </div>
                <div className={styles.profileInfo}>
                  <h3>
                    Cristian
                    <br />
                    Godoy
                  </h3>
                  <p>Fundador y director de arte</p>
                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    className={styles.linkedin}
                    data-lift-parent
                  >
                    <LiftText>Linkedin</LiftText>
                  </a>
                </div>
                <div className={styles.awards}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/awards.jpg" alt="Premios FEPIS" />
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      <Reveal y={28}>
        <Footer
          leftAction={{ label: "Proyectos", href: "/" }}
          rightAction={{ label: "Contacto", href: "/contacto" }}
        />
      </Reveal>
    </div>
  );
}
