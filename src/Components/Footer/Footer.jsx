import React from "react";
import { Link } from "react-router";
import { FaInstagram, FaWhatsapp, FaHeart, FaMapMarkerAlt, FaGift } from "react-icons/fa";
import { INSTAGRAM_HANDLE, WHATSAPP_NUMBER, BRAND_NAME, BRAND_SUBTITLE } from "../../data/productsData";
import "./Footer.css";

export default function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hola Xoana! Quisiera consultar por un pedido personalizado."
  )}`;

  return (
    <footer className="footer-container">
      <div className="footer-top-gold-bar"></div>
      <div className="footer-content">
        <div className="footer-brand-column">
          <div className="footer-logo">
            <img src="/images/logo.png" alt="Flor de Liz" className="footer-logo-img" />
            <div>
              <h3>{BRAND_NAME}</h3>
              <p className="footer-subtitle">{BRAND_SUBTITLE}</p>
            </div>
          </div>
          <p className="footer-desc">
            Cosmética botánica, kits de regalo, velas de soja, jabones artesanales y sahumerios hechos a mano con amor y energía pura.
          </p>
          <div className="footer-social-links">
            <a
              href={`https://instagram.com/${INSTAGRAM_HANDLE.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
            >
              <FaInstagram /> {INSTAGRAM_HANDLE}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn whatsapp"
            >
              <FaWhatsapp /> Contactar por WhatsApp
            </a>
          </div>
        </div>

        <div className="footer-links-column">
          <h4>Categorías</h4>
          <ul>
            <li><Link to="/kits">Kits & Cajitas Personalizadas</Link></li>
            <li><Link to="/velas">Velas de Soja & Aromáticas</Link></li>
            <li><Link to="/jabones">Jabones Artesanales</Link></li>
            <li><Link to="/sahumerios">Sahumerios & Inciensos</Link></li>
          </ul>
        </div>

        <div className="footer-promo-column">
          <div className="footer-promo-card">
            <div className="promo-icon"><FaGift /></div>
            <div>
              <h4>Hacemos tu pedido personalizado</h4>
              <p>Contiene jabones, sahumerios o velas. ¡Reservá el tuyo para regalar o regalarte!</p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="promo-btn">
                Pedir mi Cajita
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {BRAND_NAME}. Todos los derechos reservados.</p>
        <p className="footer-crafted">
          Diseñado con <FaHeart className="heart-icon" /> para Xoana Vera
        </p>
      </div>
    </footer>
  );
}
