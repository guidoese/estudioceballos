import { Camera, ArrowUpRight } from "lucide-react";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
} from "../../data/landingData";

const footerLinks = [
  ["Inicio", "#inicio"],
  ["Áreas de práctica", "#practica"],
  ["Sobre mí", "#sobre-mi"],
  ["Preguntas frecuentes", "#preguntas"],
  ["Contacto", "#contacto"],
];

export default function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quisiera solicitar asesoramiento profesional.")}`;
  return (
    <footer className="site-footer">
      <div className="site-footer__main section-shell">
        <a
          className="brand brand--footer"
          href="#inicio"
          aria-label="Ceballos Abogada, ir al inicio"
        >
          <span className="brand__name">CEBALLOS</span>
          <span className="brand__rule" />
          <span className="brand__role">ABOGADA</span>
        </a>
        <p>
          Derecho Penal
          <br />
          <span>Buenos Aires, Argentina</span>
        </p>
        <nav className="site-footer__nav" aria-label="Navegación secundaria">
          {footerLinks.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="site-footer__social">
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp <ArrowUpRight size={14} />
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            <Camera size={14} />
            {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
      <div className="site-footer__bottom section-shell">
        <span>© {new Date().getFullYear()} Ceballos Abogada</span>
        <a
          href="#privacidad"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("privacy-notice")?.showModal();
          }}
        >
          Aviso de privacidad
        </a>
        <span>
          La información de este sitio es general y no constituye asesoramiento
          legal.
        </span>
      </div>
      <dialog
        className="privacy-dialog"
        id="privacy-notice"
        aria-labelledby="privacy-title"
      >
        <button
          type="button"
          aria-label="Cerrar aviso de privacidad"
          onClick={() => document.getElementById("privacy-notice")?.close()}
        >
          ×
        </button>
        <p className="eyebrow">Privacidad</p>
        <h2 id="privacy-title">Aviso de privacidad</h2>
        <p>
          El formulario no envía datos directamente a este sitio: prepara un
          mensaje en WhatsApp que podrás revisar antes de enviarlo. No compartas
          datos sensibles ni detalles de causas penales por canales públicos. La
          consulta inicial no implica aceptación de representación legal.
        </p>
      </dialog>
    </footer>
  );
}
