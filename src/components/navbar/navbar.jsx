import { useEffect, useState } from "react";
import useActiveSection from "../../hooks/useactivesection";
import "./navbar.css";
import logo from "../../assets/navbar/stmlogoblanco.svg";

const links = [
  ["nosotros", "Nosotros"],
  ["servicios", "Servicios"],
  ['por-que-stm','¿Por qué STM?'],
  ["certificaciones", "Certificaciones"],
  ["contacto", "Contacto"],
];
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false),
    [open, setOpen] = useState(false);
  const active = useActiveSection(links.map((l) => l[0]));
  useEffect(() => {
    const f = () => setScrolled(scrollY > 40);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header
      className={`navbar ${scrolled ? "navbar--solid" : ""} ${open ? "navbar--open" : ""}`}
    >
      <div className="container navbar_bar">
        <a href="#inicio" className="navbar_logo">
          <img src={logo} alt="STM Soluciones en Tecnología y Mantenimiento" />
        </a>
        <button
          className="navbar_toggle"
          aria-label="Menú"
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
        <nav className="navbar_links">
          {links.map(([id, t]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "is-active" : ""}
              onClick={() => setOpen(false)}
            >
              {t}
            </a>
          ))}
          <a
            href="#contacto"
            className="btn btn--primary"
            onClick={() => setOpen(false)}
          >
            Solicitar asesoría <span>→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
