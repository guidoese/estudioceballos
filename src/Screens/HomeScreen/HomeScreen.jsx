import React, { useState } from "react";
import { Link } from "react-router";
import { FaGift, FaFlushed, FaSpa, FaFire, FaFeather, FaWhatsapp, FaInstagram, FaStar, FaChevronRight } from "react-icons/fa";
import { PRODUCTS, INSTAGRAM_HANDLE, WHATSAPP_NUMBER, BRAND_NAME, BRAND_SUBTITLE } from "../../data/productsData";
import ProductCard from "../../Components/ProductCard/ProductCard";
import ProductModal from "../../Components/ProductModal/ProductModal";
import "./HomeScreen.css";

export default function HomeScreen() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Combine top products from all categories for the featured section
  const featuredProducts = [
    PRODUCTS.kits[0],
    PRODUCTS.velas[0],
    PRODUCTS.jabones[0],
    PRODUCTS.sahumerios[0]
  ];

  const whatsappFlyerUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hola Xoana! Vi la promoción del flyer de cajitas personalizadas (jabones, sahumerios y velas) y me gustaría reservar la mía."
  )}`;

  return (
    <div className="home-container">
      {/* HERO SECTION based on Flyer */}
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-text-side">
            <span className="hero-badge">Día de la Madre & Fechas Especiales</span>
            <h1 className="hero-title">
              AROMATERAPIA <br />
              <span className="gold-text">FLOR DE LIZ</span>
            </h1>
            <p className="hero-subtitle">{BRAND_SUBTITLE}</p>
            
            <div className="hero-promo-box">
              <div className="promo-box-header">
                <FaGift className="promo-icon" />
                <h3>Hacemos tu pedido personalizado de cajitas</h3>
              </div>
              <p>Contiene jabones, sahumerios o velas. ¡Reservá el tuyo!</p>
              <div className="promo-social-tag">
                <FaInstagram /> <span>{INSTAGRAM_HANDLE}</span>
              </div>
            </div>

            <div className="hero-actions">
              <a
                href={whatsappFlyerUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn primary-btn"
              >
                <FaWhatsapp /> Reservar mi Cajita
              </a>
              <a href="#categorias" className="hero-btn secondary-btn">
                Explorar Catálogo
              </a>
            </div>
          </div>

          <div className="hero-image-side">
            <div className="hero-flyer-card">
              <img
                src="/images/flyer.jpg"
                alt="Flyer Día de la Madre - Flor de Liz Aromaterapia"
                className="hero-flyer-img"
              />
              <div className="flyer-card-badge">Flyer Oficial</div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES GRID SECTION */}
      <section id="categorias" className="categories-section">
        <div className="section-header">
          <span className="section-subtitle">Nuestras Colecciones</span>
          <h2 className="section-title">Descubrí nuestros Aromas</h2>
          <div className="title-divider"></div>
        </div>

        <div className="categories-grid">
          <Link to="/kits" className="category-card kits-bg">
            <div className="category-card-overlay"></div>
            <div className="category-card-content">
              <div className="category-icon-wrapper"><FaGift /></div>
              <h3>Kits & Cajitas</h3>
              <p>Sets listos para regalar o armar a tu medida</p>
              <span className="category-link-text">Ver Kits <FaChevronRight /></span>
            </div>
          </Link>

          <Link to="/velas" className="category-card velas-bg">
            <div className="category-card-overlay"></div>
            <div className="category-card-content">
              <div className="category-icon-wrapper"><FaFire /></div>
              <h3>Velas de Soja</h3>
              <p>Vertidas a mano con flores y aromas envolventes</p>
              <span className="category-link-text">Ver Velas <FaChevronRight /></span>
            </div>
          </Link>

          <Link to="/jabones" className="category-card jabones-bg">
            <div className="category-card-overlay"></div>
            <div className="category-card-content">
              <div className="category-icon-wrapper"><FaSpa /></div>
              <h3>Jabones Artesanales</h3>
              <p>Cosmética natural humectante y botánica</p>
              <span className="category-link-text">Ver Jabones <FaChevronRight /></span>
            </div>
          </Link>

          <Link to="/sahumerios" className="category-card sahumerios-bg">
            <div className="category-card-overlay"></div>
            <div className="category-card-content">
              <div className="category-icon-wrapper"><FaFeather /></div>
              <h3>Sahumerios</h3>
              <p>Atados de hierbas y sahumadores de autor</p>
              <span className="category-link-text">Ver Sahumerios <FaChevronRight /></span>
            </div>
          </Link>
        </div>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section className="featured-section">
        <div className="section-header">
          <span className="section-subtitle">Lo más elegido</span>
          <h2 className="section-title">Productos Destacados</h2>
          <div className="title-divider"></div>
        </div>

        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* CUSTOM BOX BUILDER BANNER */}
      <section className="custom-banner-section">
        <div className="custom-banner-card">
          <div className="custom-banner-content">
            <span className="badge-gold">Cajitas a Medida</span>
            <h2>¿Querés armar tu Cajita Personalizada?</h2>
            <p>
              Elegí entre nuestros jabones artesanales, sahumerios y velas aromáticas. Nosotros preparamos la caja con lazo violeta, pétalos y dedicatoria especial.
            </p>
            <a
              href={whatsappFlyerUrl}
              target="_blank"
              rel="noreferrer"
              className="banner-cta-btn"
            >
              <FaWhatsapp /> Armar mi pedido por WhatsApp
            </a>
          </div>
          <div className="custom-banner-image-wrapper">
            <img src="/images/kit_box.png" alt="Cajita personalizada" className="custom-banner-img" />
          </div>
        </div>
      </section>

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
