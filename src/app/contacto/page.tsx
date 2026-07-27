import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro, Reveal } from "@/components/motion";
import styles from "./contacto.module.css";

export const metadata: Metadata = {
  title: "Contacto",
};

export default function ContactoPage() {
  return (
    <div className="page-shell">
      <Header active="contacto" />

      <main className={styles.main}>
        <PageIntro>
          <div data-intro className={styles.left}>
            <h1 className={styles.heading}>
              Trabajemos
              <br />
              juntos
            </h1>
            <div className={styles.copy}>
              <p className={styles.lead}>
                ¿Tenés un proyecto?
                <br />
                Tenemos el equipo.
              </p>
              <p>
                Trabajamos tanto con marcas como con agencias que necesitan
                sumar experiencia sin sumar estructura. El mismo nivel de
                compromiso, el mismo resultado.
                <br />
                <strong className={styles.escribinos}>Escribinos.</strong>
              </p>
            </div>
          </div>
        </PageIntro>

        <Reveal delay={0.15} y={36} className={styles.right}>
          <ContactForm />
        </Reveal>
      </main>

      <Reveal y={28}>
        <Footer />
      </Reveal>
    </div>
  );
}
