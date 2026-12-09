import { useEffect, useState } from "react";
export default function useActiveSection(ids) {
  const [a, setA] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((i) => {
      const el = document.getElementById(i);
      el && io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return a;
}
