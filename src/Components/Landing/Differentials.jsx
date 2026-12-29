import { Ear, MessageCircleMore, ScanSearch, Shield } from "lucide-react";

const points = [
  {
    icon: Ear,
    title: "Escucha y atención",
    text: "Un espacio para comprender lo que estás atravesando.",
  },
  {
    icon: ScanSearch,
    title: "Análisis particular",
    text: "Cada situación se estudia en su propio contexto.",
  },
  {
    icon: MessageCircleMore,
    title: "Comunicación clara",
    text: "Información explicada de forma cercana y comprensible.",
  },
  {
    icon: Shield,
    title: "Compromiso y reserva",
    text: "Atención profesional con respeto por la confidencialidad.",
  },
];

export default function Differentials() {
  return (
    <section
      className="differentials section-shell section-pad"
      aria-labelledby="differentials-title"
    >
      <div className="section-heading section-heading--center">
        <p className="eyebrow">Una forma de ejercer</p>
        <h2 id="differentials-title">
          Una atención que entiende
          <br />
          <em>cada situación.</em>
        </h2>
      </div>
      <div className="differentials__grid">
        {points.map(({ icon: Icon, title, text }, index) => (
          <article className="differential" key={title}>
            <span className="differential__number">0{index + 1}</span>
            <Icon size={22} strokeWidth={1.45} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
