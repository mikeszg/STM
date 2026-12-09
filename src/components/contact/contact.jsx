import "./contact.css";
const f = [
  ["nombre", "Nombre"],
  ["empresa", "Empresa"],
  ["email", "Correo electrónico"],
  ["telefono", "Teléfono"],
];

export default function Contact() {
  return (
    <section id="contacto" className="contact">
      <div className="container contact_grid">
        <div data-reveal="left">
          <p className="eyebrow">Contacto</p>
          <h2>¿Tienes un proyecto en mente?</h2>
          <p>
            En STM estamos listos para ayudarte a desarrollar soluciones
            tecnológicas y de infraestructura.
          </p>
          <address>
            <a href="tel:+524421345678">+52 442 134 5678</a>
            <span>
              Querétaro, Qro. 76000
              <br />
              México
            </span>
          </address>
        </div>
        <form
          className="contact_form"
          data-reveal="right"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="contact_fields">
            {f.map(([id, l]) => (
              <label key={id}>
                {l} *
                <input
                  name={id}
                  type={id === "email" ? "email" : "text"}
                  required
                />
              </label>
            ))}
          </div>
          <label>
            Servicio de interés
            <select name="servicio" defaultValue="">
              <option value="" disabled>
                Selecciona una opción
              </option>
              <option>Infraestructura y tecnología</option>
              <option>CCTV y videovigilancia</option>
              <option>Seguridad perimetral</option>
              <option>Control de accesos</option>
              <option>Detección y extinción de incendios</option>
              <option>Otro</option>
            </select>
          </label>
          <label>
            Cuéntanos sobre tu proyecto *
            <textarea name="mensaje" rows="4" required />
          </label>
          <button className="btn btn--primary" type="submit">
            Enviar mensaje <span>→</span>
          </button>
        </form>
      </div>
    </section>
  );
}
