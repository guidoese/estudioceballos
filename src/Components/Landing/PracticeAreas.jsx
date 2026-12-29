import {
  ArrowUpRight,
  FileText,
  HeartHandshake,
  Landmark,
  Search,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { practiceAreas, WHATSAPP_NUMBER } from "../../data/landingData";

const icons = {
  scale: Scale,
  heart: HeartHandshake,
  file: FileText,
  search: Search,
  shield: ShieldCheck,
  landmark: Landmark,
};

export default function PracticeAreas() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quisiera consultar por asesoramiento en Derecho Penal.")}`;

  return (
    <section
      className="practice section-shell section-pad"
      id="practica"
      aria-labelledby="practice-title"
    >
      <div className="section-heading section-heading--split">
        <div>
          <p className="eyebrow">Áreas de práctica</p>
          <h2 id="practice-title">
            Defensa y asesoramiento
            <br />
            <em>en Derecho Penal</em>
          </h2>
        </div>
        <p className="section-heading__text">
          Cada situación es diferente. Por eso, cada caso merece atención,
          análisis y una estrategia jurídica adecuada.
        </p>
      </div>
      <div className="practice__grid">
        {practiceAreas.map((area) => {
          const Icon = icons[area.icon];
          return (
            <article className="practice-card" key={area.number}>
              <div className="practice-card__top">
                <span>{area.number}</span>
                <Icon size={20} strokeWidth={1.45} aria-hidden="true" />
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Consultar por ${area.title}`}
              >
                <ArrowUpRight size={17} />
              </a>
            </article>
          );
        })}
      </div>
      <p className="practice__note">
        Las áreas enumeradas son orientativas y están sujetas a validación por
        la profesional.
      </p>
    </section>
  );
}
