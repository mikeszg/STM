import "./whystm.css";
import whyBg from "../../assets/whystm/bg.svg";

const reasons = [
  [
    "Experiencia especializada",
    "Más de 15 años desarrollando proyectos tecnológicos y de infraestructura.",
  ],
  ["Cobertura nacional", "Capacidad de atención en todo México."],
  [
    "Equipo multidisciplinario",
    "170 especialistas con experiencia en diferentes áreas.",
  ],
  [
    "Soluciones integrales",
    "Desde el diseño y la ingeniería hasta la implementación y el mantenimiento.",
  ],
  [
    "Alianzas estratégicas",
    "Colaboración con fabricantes y socios tecnológicos.",
  ],
];

export default function WhySTM() {
  return (
    <section id="por-que-stm" className="why">
      <div className="why_grid">
        <div className="why_lead">
          <img className="why_bg" src={whyBg} alt="" aria-hidden="true" />
          <span className="why_ghost" aria-hidden="true">
            STM
          </span>
          <div className="why_lead-inner" data-reveal="left"></div> 
          <div className="why_lead-inner">
            <p className="eyebrow">¿Por qué STM?</p>
            <h2>Un aliado estratégico para proyectos de alta exigencia.</h2>
            <p>
              En STM combinamos experiencia, capacidad técnica y soluciones
              multidisciplinarias para atender proyectos donde la confiabilidad
              y la eficiencia son fundamentales.
            </p>
          </div>
        </div>
        <ol className="why_list" data-stagger>
          {reasons.map(([t, d], i) => (
            <li key={t} className="why_item">
              <span className="why_n">0{i + 1}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
