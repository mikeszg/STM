import "./certifications.css";
import certImage from "../../assets/certifications/01.svg";
import Gentec from "../../assets/certifications/genetec.svg";
import Hanwha from "../../assets/certifications/hanwha.svg";
import Panduit from "../../assets/certifications/panduit.svg";

//const aliados = ["Hanwha Vision", "Panduit", "Genetec"];
const aliados = [Gentec, Hanwha, Panduit];

export default function Certifications() {
  return (
    <section id="certificaciones" className="certs">
      <div className="container certs_grid">
        <div className="certs_image" data-reveal="left">
          <img src={certImage} alt="Certificaciones y alianzas" />
        </div>
        <div data-reveal="right">
          <p className="eyebrow">Certificaciones y alianzas</p>
          <h2>Calidad y respaldo en cada solución.</h2>
          <p>
            Trabajamos con aliados estratégicos y bajo estándares
            internacionales para garantizar la confiabilidad de nuestros
            proyectos.
          </p>
          <ul className="certs_row" data-stagger>
            {aliados.map((a) => (
              <li key={a}>
                <img src={a} alt="Certificación" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
