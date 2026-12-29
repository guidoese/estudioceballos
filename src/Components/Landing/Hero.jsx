import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
} from "../../data/landingData";
import PortraitPlaceholder from "./PortraitPlaceholder";

export default function Hero() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quisiera solicitar asesoramiento profesional.")}`;

  return (
    <section
      className="hero section-shell"
      id="inicio"
      aria-labelledby="hero-title"
    >
      <div className="hero__copy">
        <p className="eyebrow">
          <span className="eyebrow__dot" /> Abogada penalista · Buenos Aires
        </p>
        <h1 id="hero-title">
          Detrás de cada caso hay una persona.
          <br />
          <em>Detrás de cada defensa,</em> un compromiso.
        </h1>
        <p className="hero__intro">
          Defensa y asesoramiento en causas penales. Te explico qué hacer y
          analizamos tu caso.
        </p>
        <div className="hero__actions">
          <a
            className="button"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Solicitar asesoramiento{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="text-link" href="#sobre-mi">
            Conocer mi trabajo <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="hero__social">
          <span className="hero__social-line" />
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
          >
            {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__visual-note">
          <span>01 / 05</span>
          <span>Una mirada cercana</span>
        </div>
        <PortraitPlaceholder
          src="/images/DraCeballosHero.webp"
          alt="Lucía Daiana Ceballos en su estudio, con vestimenta profesional"
          loading="eager"
          fetchPriority="high"
        />
        <span className="hero__seal" aria-hidden="true">
          LC<span>·</span>
        </span>
        <p className="hero__visual-caption">
          Derecho Penal
          <br />
          <span>con claridad y compromiso</span>
        </p>
      </div>
    </section>
  );
}
