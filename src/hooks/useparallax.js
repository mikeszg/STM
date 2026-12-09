import { useEffect } from "react";
export default function useParallax() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let t = false;
    const f = () => {
      t = false;
      document.documentElement.style.setProperty("--scroll", window.scrollY);
    };
    const h = () => {
      if (!t) {
        t = true;
        requestAnimationFrame(f);
      }
    };
    addEventListener("scroll", h, { passive: true });
    return () => removeEventListener("scroll", h);
  }, []);
}
