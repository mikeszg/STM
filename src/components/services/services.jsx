import { services, extras } from "../../data/services";
import "./services.css";

const imgs = import.meta.glob(
  "../../assets/services/*.{jpg,jpeg,png,webp,svg}",
  { eager: true, query: "?url", import: "default" },
);
const getImg = (n) =>
  Object.entries(imgs).find(([p]) => p.includes(`/${n}.`))?.[1];

export default function Services() {
  return (
    <section id="servicios" className="services">
      <div className="container">
        <header className="services_head" data-reveal>
          <div>
            <p className="eyebrow">Nuestros servicios</p>
            <h2>Soluciones integrales para cada desafío operativo.</h2>
          </div>
          <div>
            <p>
              Diseñamos, implementamos y mantenemos soluciones que integran
              tecnología e infraestructura para mejorar el funcionamiento, la
              seguridad y la eficiencia de cada instalación.
            </p>
            <ul className="services_extras">
              {extras.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
        </header>
        <div className="services_grid" data-stagger>
          {services.map((s) => {
            const img = getImg(s.n);
            return (
              <a key={s.n} href={s.href || "#contacto"} className="card">
                {img && (
                  <img className="card_img" src={img} alt="" loading="lazy" />
                )}
                <span className="card_n">{s.n}</span>
                <h3 className="card_title">{s.title}</h3>
                <div className="card_panel">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {s.items.length > 0 && (
                    <ul>
                      {s.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  )}
                  <span className="card_cta">Ver más →</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
