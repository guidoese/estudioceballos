import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../../data/landingData";

export default function WhatsAppButton() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quisiera solicitar asesoramiento profesional.")}`;
  return (
    <a
      className="whatsapp-float"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={23} strokeWidth={1.7} />
      <span>WhatsApp</span>
    </a>
  );
}
