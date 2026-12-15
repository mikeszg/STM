import "./footer.css";
import Logo from "../../assets/footer/logo.svg";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer_bar">
        <div className="footer_logo">
          <a href="#">
          <img src={Logo} alt="Logo STM" />
          </a>
        </div>
        <a href="/privacidad.html">Aviso de privacidad</a>
        <span>Soluciones en Tecnología y Mantenimiento</span>
        <span>
          © {new Date().getFullYear()} STM. Todos los derechos reservados.
        </span>
      </div>
    </footer>
  );
}
