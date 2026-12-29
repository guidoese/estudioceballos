import { useState } from "react";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Send,
  Camera,
} from "lucide-react";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from "../../data/landingData";

export default function Contact() {
  const [formStatus, setFormStatus] = useState("");
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quisiera coordinar una consulta profesional.")}`;

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const message = formData.get("message");
    const text = [
      "Hola, quisiera coordinar una consulta profesional.",
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Teléfono: ${phone || "No indicado"}`,
      `Mensaje: ${message}`,
    ].join("\n");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setFormStatus(
      "Se abrió WhatsApp con tu mensaje. Revisalo allí y elegí si querés enviarlo.",
    );
    event.currentTarget.reset();
  }

  return (
    <section
      className="contact section-pad"
      id="contacto"
      aria-labelledby="contact-title"
    >
      <div className="contact__inner section-shell">
        <div className="contact__copy">
          <p className="eyebrow eyebrow--light">Contacto</p>
          <h2 id="contact-title">
            ¿Necesitás
            <br />
            <em>asesoramiento?</em>
          </h2>
          <p className="contact__lead">
            Cada situación merece ser escuchada y analizada. Comunicate para
            coordinar una consulta.
          </p>
          <a
            className="contact__whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <MessageCircle size={20} />
            </span>
            <span>
              <small>Escribime por WhatsApp</small>
              <strong>{WHATSAPP_DISPLAY}</strong>
            </span>
            <ArrowUpRight size={17} />
          </a>
          <div className="contact__meta">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              <Camera size={16} />
              {INSTAGRAM_HANDLE}
            </a>
            <span>
              <MapPin size={16} />
              Buenos Aires, Argentina
            </span>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="contact-form__eyebrow">Primer contacto</p>
          <h3>Contame cómo puedo ayudarte.</h3>
          <p className="contact-form__note">
            Completá tus datos para abrir un mensaje en WhatsApp.
          </p>
          <div className="contact-form__fields">
            <label>
              Nombre
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Correo electrónico
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Teléfono <span>(opcional)</span>
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              Mensaje
              <textarea
                name="message"
                rows="3"
                required
                placeholder="Contanos brevemente el motivo general de tu consulta."
              />
            </label>
          </div>
          <p className="contact-form__privacy">
            Por tu privacidad, no incluyas datos sensibles ni detalles de una
            causa penal en este formulario. El envío no implica aceptación de
            representación legal. Tus datos se abrirán en WhatsApp para que
            revises el mensaje antes de enviarlo.
          </p>
          <button className="button contact-form__submit" type="submit">
            Continuar por WhatsApp <Send size={15} />
          </button>
          {formStatus && (
            <p className="contact-form__status" role="status">
              {formStatus}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
