import Navbar from "./components/navbar/navbar";
import Hero from "./components/hero/hero";
import About from "./components/about/about";
import Services from "./components/services/services";
import Certifications from "./components/certifications/certifications";
import Contact from "./components/contact/contact";
import Footer from "./components/footer/footer";
import useReveal from "./hooks/usereveal";
import useParallax from "./hooks/useparallax";
import Whystm from "./components/whystm/whystm";


export default function App() {
  useReveal();
  useParallax();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Whystm />
        <Certifications />
        {/* <Contact /> */}
      </main>
      <Footer />
    </>
  );
}
