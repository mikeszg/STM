import { useEffect, useRef, useState } from "react";
export default function Counter({ to, prefix = "", suffix = "" }) {
  const ref = useRef(null),
    [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      setV(to);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const s = performance.now(),
          d = 1600,
          f = (t) => {
            const p = Math.min((t - s) / d, 1);
            setV(Math.round(to * (1 - Math.pow(1 - p, 4))));
            p < 1 && requestAnimationFrame(f);
          };
        requestAnimationFrame(f);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {prefix}
      {v}
      {suffix}
    </span>
  );
}
