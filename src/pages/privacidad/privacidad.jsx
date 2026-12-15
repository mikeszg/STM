import "./privacidad.css";

const secciones = [
  [
    "Aceptación de los términos",
    "El acceso y uso de este sitio web, operado por STM (Soluciones en Tecnología y Mantenimiento), implica la aceptación de los presentes términos y condiciones. Si no está de acuerdo con ellos, le pedimos abstenerse de utilizar el sitio.",
  ],
  [
    "Objeto del sitio",
    "Este sitio tiene como finalidad presentar a STM, sus servicios de tecnología, ingeniería y mantenimiento, y facilitar el contacto con personas y empresas interesadas en nuestras soluciones. El contenido es informativo y no constituye una oferta vinculante ni un contrato de servicios.",
  ],
  [
    "Uso permitido",
    "El usuario se compromete a utilizar el sitio de forma lícita y de buena fe. Queda prohibido realizar acciones que dañen, inhabiliten o sobrecarguen el sitio, intentar acceder sin autorización a sus sistemas, enviar información falsa o de terceros sin su consentimiento, o utilizar el sitio para fines contrarios a la ley.",
  ],
  [
    "Servicios y cotizaciones",
    "La descripción de los servicios publicada en este sitio es de carácter general. Las condiciones, alcances, tiempos y costos de cada proyecto se definen de manera individual mediante una cotización o contrato formal entre STM y el cliente. Enviar el formulario de contacto no obliga a ninguna de las partes a contratar.",
  ],
  [
    "Propiedad intelectual",
    "El nombre, logotipo, diseño, textos, imágenes y demás contenidos de este sitio son propiedad de STM o se utilizan con autorización de sus titulares, y están protegidos por las leyes de propiedad intelectual aplicables. Las marcas de terceros mencionadas, como las de nuestros aliados tecnológicos, pertenecen a sus respectivos propietarios. No se autoriza su reproducción, distribución o modificación sin consentimiento previo y por escrito.",
  ],
  [
    "Información del sitio",
    "STM procura que la información publicada sea exacta y esté actualizada, pero puede modificarla, corregirla o retirarla en cualquier momento y sin previo aviso. No garantizamos que el sitio esté libre de interrupciones o errores.",
  ],
  [
    "Limitación de responsabilidad",
    "STM no será responsable por daños derivados del uso o la imposibilidad de uso del sitio, ni por decisiones tomadas con base en su contenido informativo. Tampoco es responsable del contenido o las políticas de sitios de terceros a los que pudiera enlazarse este sitio.",
  ],
  [
    "Protección de datos personales",
    "Los datos que el usuario proporcione a través del formulario de contacto se tratan conforme a nuestro Aviso de privacidad, disponible en este sitio.",
  ],
  [
    "Modificaciones",
    "STM se reserva el derecho de modificar estos términos y condiciones en cualquier momento. Los cambios entrarán en vigor a partir de su publicación en esta página, por lo que recomendamos consultarla periódicamente.",
  ],
  [
    "Legislación aplicable",
    "Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia relacionada con ellos, las partes se someten a la jurisdicción de los tribunales competentes en México.",
  ],
  [
    "Contacto",
    "Para cualquier duda sobre estos términos puede escribirnos desde el formulario de contacto de este sitio, llamar al +52 442 224 5156 o visitarnos en AV. Antea #1032 Interior 303 Colonia Jurica Querétaro, Querétaro, México CP 76100.",
  ],
];

export default function Privacidad() {
  return (
    <main className="priv">
      <div className="container priv_wrap">
        <a href="/" className="priv_back">
          ← Volver al inicio
        </a>
        <p className="eyebrow">Legal</p>
        <h1>Aviso de privacidad</h1>
        <p className="priv_date">Última actualización: 15 de diciembre de 2026</p>
        {secciones.map(([t, d], i) => (
          <section key={t} className="priv_sec">
            <h2>
              <span>0{i + 1}</span>
              {t}
            </h2>
            <p>{d}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
