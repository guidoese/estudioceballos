import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_NUMBER } from "../../data/landingData";
import PortraitPlaceholder from "./PortraitPlaceholder";

export default function About() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola Lucía, quisiera conocer más sobre tu trabajo.")}`;

  return (
    <section
      className="about section-pad"
      id="sobre-mi"
      aria-labelledby="about-title"
    >
      <div className="about__inner section-shell">
        <div className="about__portrait">
          <PortraitPlaceholder
            variant="about"
            src="/images/DraCeballosSobreMi.webp"
            alt="Retrato de Lucía Daiana Ceballos con saco color malva"
          />
          <span className="about__portrait-caption">
            Una práctica jurídica con mirada humana
          </span>
        </div>
        <div className="about__copy">
          <p className="eyebrow">Sobre mí</p>
          <h2 id="about-title">
            ¿Quién está detrás de <em>Ceballos Abogada?</em>
          </h2>
          <div className="about__body">
            <p>Soy Lucía Daiana Ceballos, abogada penalista.</p>
            <p>
              Me interesa el Derecho Penal, pero también las personas, las
              historias y los contextos que hay detrás de cada caso.
            </p>
            <p>
              Entiendo la abogacía como una forma de escuchar, acompañar y
              pensar estrategias para cada situación. Porque no hay dos casos
              iguales.
            </p>
            <p>
              Mi objetivo es brindar un espacio donde el Derecho Penal pueda
              explicarse de forma clara, con análisis y acompañamiento
              profesional.
            </p>
          </div>
          <div
            className="about__details"
            aria-label="Información profesional pendiente de completar"
          >
            <span>
              Matrícula profesional <b>Información por incorporar</b>
            </span>
            <span>
              Formación y trayectoria <b>Información por incorporar</b>
            </span>
          </div>
          <a
            className="text-link"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Hablemos de tu consulta <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
