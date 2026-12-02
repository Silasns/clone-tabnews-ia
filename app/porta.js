"use client";

import { useEffect, useRef } from "react";

export default function Porta({ children }) {
  const cena = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    let agendado = false;

    function atualizar() {
      agendado = false;
      const r = cena.current.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      // a porta começa a abrir quando a cena encosta no topo e termina aos 80% do percurso
      let p = total > 0 ? -r.top / (total * 0.8) : 1;
      p = Math.min(1, Math.max(0, p));
      // suavização (ease-in-out)
      p = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      root.style.setProperty("--p", p.toFixed(4));
    }

    function pedir() {
      if (!agendado) {
        agendado = true;
        requestAnimationFrame(atualizar);
      }
    }

    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    atualizar();
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);

  return (
    <section className="cena" ref={cena}>
      {children}
    </section>
  );
}
