import { Suspense } from "react";
import { connection } from "next/server";
import Confete from "./confete";

const URL_TABNEWS = "https://www.tabnews.com.br";

// Se a API do TabNews demorar, desistimos e mostramos a mensagem de erro.
const TEMPO_LIMITE_MS = 3000;

// O total vem do cabeçalho de paginação da API pública, pedindo só 1 item.
async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(`${URL_TABNEWS}/api/v1/contents?page=1&per_page=1&strategy=new`, {
      cache: "no-store",
      signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
    });
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function Contador() {
  await connection(); // busca a cada acesso, sem prerender no build
  const total = await buscarTotalDeConteudos();

  return (
    <p className="contador">
      {total === null ? (
        "Não foi possível carregar o total de conteúdos agora."
      ) : (
        <>
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no TabNews
        </>
      )}
    </p>
  );
}

export default function Home() {
  return (
    <main className="construcao">
      <Confete />
      <p className="selo">Em construção</p>
      <h1 className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem trabalha
        com tecnologia e precisa consumir conteúdos com valor concreto.
      </h1>

      {/* O resto da página chega na hora; só o contador espera pela API. */}
      <Suspense fallback={<p className="contador">Carregando total de conteúdos…</p>}>
        <Contador />
      </Suspense>

      <a className="link" href={URL_TABNEWS} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
