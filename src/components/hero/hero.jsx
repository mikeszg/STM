import heroImg from "../../assets/hero/hero.svg";
import "./hero.css";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero_photo">
        <img src={heroImg} alt="Infraestructura tecnológica STM" />
      </div>
      <span className="hero_ghost" aria-hidden="true">
        STM
      </span>
      <div className="container hero_content">
        <p className="eyebrow fade-up">
          Soluciones en Tecnología y Mantenimiento
        </p>
        <h1 className="hero_title">
          <span className="mask">
            <span>Soluciones tecnológicas</span>
          </span>
          <span className="mask">
            <span>e infraestructura para</span>
          </span>
          <span className="mask">
            <span>
              operaciones que <em>no pueden detenerse.</em>
            </span>
          </span>
        </h1>
        <p className="hero_text fade-up d2">
          Integramos tecnología, ingeniería y mantenimiento para desarrollar
          soluciones que fortalecen la seguridad, optimizan la infraestructura y
          garantizan la continuidad operativa de empresas e industrias.
        </p>
        <div className="fade-up d3">
          <a href="#contacto" className="btn btn--primary">
            Solicitar asesoría <span>→</span>
          </a>
        </div>
      </div>
      <div className="hero_line" aria-hidden="true" />
    </section>
  );
}
