import "./certifications.css";
const iso = ["ISO 9001", "ISO 20000-1", "ISO 27001"],
  aliados = ["Hanwha Vision", "Panduit", "Genetec"];
export default function Certifications() {
  return (
    <section id="certificaciones" className="certs">
      <div className="container certs_grid">
        <div
          className="certs_img"
          data-reveal="left"
          role="img"
          aria-label="Alianzas y respaldo"
        />
        <div data-reveal="right">
          <p className="eyebrow">Certificaciones y alianzas</p>
          <h2>Calidad y respaldo en cada solución.</h2>
          <p>
            Trabajamos con aliados estratégicos y bajo estándares
            internacionales para garantizar la confiabilidad de nuestros
            proyectos.
          </p>
          <ul className="certs_row" data-stagger>
            {iso.map((i) => (
              <li key={i} className="certs_iso">
                {i}
              </li>
            ))}
          </ul>
          <ul className="certs_row" data-stagger>
            {aliados.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
