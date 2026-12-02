import Porta from "./porta";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <h1 className="destaque">ente</h1>
        <div className="divisor" aria-hidden="true"></div>
        <p className="texto">
          (...)a minha alma, despindo-se inocentemente perante o seu carinho. Me pego pensando
          <em>“você nunca mais se sentir sozinho”</em>
        </p>
        <p className="autora">autora SESCC.SUN</p>
        <span className="dica">role</span>
      </section>

      <Porta>
        <div className="palco">
          <div className="batente">
            <div className="interior">
              <p>para você</p>
              <a
                className="botao"
                href="https://wa.me/5571999557110?text=Vamos%20sair%20hoje%20pra%20comer%2C%20eu%20pago%20te%20amo%21"
                target="_blank"
                rel="noopener"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-7.5-4.6-10-9.2C.3 8.6 2.2 4.5 6 4.5c2.2 0 3.5 1.2 4.2 2.3h.1c.7-1.1 2-2.3 4.2-2.3 3.8 0 5.7 4.1 4 7.3C19.5 16.4 12 21 12 21z" />
                </svg>
                Te amo
              </a>
            </div>
            <div className="folha esq" aria-hidden="true">
              <span className="macaneta"></span>
            </div>
            <div className="folha dir" aria-hidden="true">
              <span className="macaneta"></span>
            </div>
          </div>
        </div>
      </Porta>

      <footer className="rodape">SESCC.SUN</footer>
    </main>
  );
}
