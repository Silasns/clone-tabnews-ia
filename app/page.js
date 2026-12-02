import { connection } from "next/server";
import Confete from "./confete";

const URL_TABNEWS = "https://www.tabnews.com.br";

// O total vem do cabeçalho de paginação da API pública, pedindo só 1 item.
async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(`${URL_TABNEWS}/api/v1/contents?page=1&per_page=1&strategy=new`, {
      cache: "no-store",
    });
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  await connection(); // renderiza a cada acesso, sem prerender no build
  const total = await buscarTotalDeConteudos();

  return (
    <main className="construcao">
      <Confete />
      <p className="selo">Em construção</p>
      <h1 className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem trabalha
        com tecnologia e precisa consumir conteúdos com valor concreto.
      </h1>

      <p className="contador">
        {total === null ? (
          "Não foi possível carregar o total de conteúdos agora."
        ) : (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no TabNews
          </>
        )}
      </p>

      <a className="link" href={URL_TABNEWS} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
