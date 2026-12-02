"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// A biblioteca só é baixada depois da hidratação, fora do bundle inicial.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    // quem pede menos movimento no sistema não vê o confete
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTerminou(true);
      return;
    }

    function medir() {
      setTamanho({ largura: window.innerWidth, altura: window.innerHeight });
    }
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  // só desenha no navegador, depois de saber o tamanho da janela;
  // ao terminar, desmonta para liberar o canvas e o listener de resize
  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.largura}
      height={tamanho.altura}
      numberOfPieces={400}
      recycle={false}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
