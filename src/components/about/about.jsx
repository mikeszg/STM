import Counter from "./counter";
import "./about.css";
import aboutImg from "../../assets/about/about.svg";

const stats = [
  [15, "+", "Años de experiencia"],
  [170, "", "Especialistas"],
  [32, "", "Estados de México con cobertura"],
];
export default function About() {
  return (
    <section id="nosotros" className="about">
      <div className="container about_grid">
        <div className="about_text" data-reveal="left">
          <p className="eyebrow">Nosotros</p>
          <h2>
            Experiencia, innovación y capacidad técnica para transformar
            industrias.
          </h2>
          <p>
            En STM desarrollamos soluciones integrales y personalizadas en
            tecnología, ingeniería y mantenimiento. Con más de 15 años de
            experiencia, combinamos conocimiento técnico, innovación y un equipo
            de 170 especialistas para atender proyectos de diferentes escalas y
            niveles de complejidad.
          </p>
          <p>
            Nuestra experiencia nos permite intervenir en entornos críticos,
            ofreciendo soluciones confiables que responden a las necesidades de
            cada operación.
          </p>
        </div>
        <div className="about_visual" data-reveal="right">
          <img className="about_img" src={aboutImg} alt="Instalaciones STM" />
          <ul className="about_stats" data-stagger>
            {stats.map(([n, s, l]) => (
              <li key={l}>
                <strong>
                  <Counter to={n} suffix={s} />
                </strong>
                <span>{l}</span>
              </li>
            ))}
            <li>
              <strong>★</strong>
              <span>Experiencia en proyectos de gran escala</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
