import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["Inicio", "#inicio"],
  ["Áreas de práctica", "#practica"],
  ["Sobre mí", "#sobre-mi"],
  ["Preguntas frecuentes", "#preguntas"],
  ["Contacto", "#contacto"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          className="brand"
          href="#inicio"
          aria-label="Ceballos Abogada, ir al inicio"
          onClick={closeMenu}
        >
          <span className="brand__name">CEBALLOS</span>
          <span className="brand__rule" />
          <span className="brand__role">ABOGADA</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav
          id="site-navigation"
          className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
          aria-label="Navegación principal"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a
            className="button button--small site-nav__cta"
            href="#contacto"
            onClick={closeMenu}
          >
            Solicitar consulta <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
