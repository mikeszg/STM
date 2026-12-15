import { useEffect, useRef } from "react";
import "./contact.css";

const CALENDLY_URL =
  "https://calendly.com/contacto-stmc/30min?hide_gdpr_banner=1&primary_color=0d9488";
const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

export default function Contact() {
  const calendlyRef = useRef(null);

  useEffect(() => {
    const container = calendlyRef.current;

    const init = () => {
      container.innerHTML = ""; 
      window.Calendly.initInlineWidget({
        url: CALENDLY_URL,
        parentElement: container,
      });
    };

    if (window.Calendly) {
      init();
      return;
    }

    let script = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", init);
    return () => script.removeEventListener("load", init);
  }, []);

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
            <a href="tel:+524421345678">+52 442 224 5156</a>
            <a href="https://maps.app.goo.gl/rHpaXwE9wXmPpKDc7"
              target="_blank"
              rel="noopener noreferrer"
            >
              AV. Antea #1032 Interior 303 Colonia Jurica Querétaro, Querétaro, México CP 76100
            </a>
            <span>
              <a href="mailto:contacto@stmc.mx">contacto@stmc.mx</a>
            </span>
          </address>
        </div>

        <div className="contact_calendly">
          <div ref={calendlyRef} className="contact_calendly-widget" />
        </div>
      </div>
    </section>
  );
}