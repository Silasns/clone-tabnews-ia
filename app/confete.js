"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    function medir() {
      setTamanho({ largura: window.innerWidth, altura: window.innerHeight });
    }
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  // só desenha no navegador, depois de saber o tamanho da janela
  if (!tamanho) return null;

  return (
    <Confetti
      width={tamanho.largura}
      height={tamanho.altura}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
