import './App.css'

import produto1 from './images/produto1.png.jpg'
import produto2 from './images/produto2.jpg.jpg'
import produto3 from './images/produto3.webp.jpg'
function App() {
  const whatsapp = 'https://wa.me/'

  return (
    <div className="site">

      {/* CABEÇALHO */}
      <header className="cabecalho">

        <a href="#inicio" className="logo">
          HABITUS
          <span>FIT</span>
        </a>

        <nav className="menu">
          <a href="#inicio">Início</a>
          <a href="#produtos">Produtos</a>
          <a href="#categorias">Categorias</a>
          <a href="#sobre">Sobre nós</a>
          <a href="#contato">Contato</a>
        </nav>

        <a
          className="instagram"
          href="https://www.instagram.com/habitusfit_/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram
        </a>

      </header>


      <main>

        {/* INÍCIO */}
        <section id="inicio" className="hero">

          <div className="hero-conteudo">

            <p className="subtitulo">
              HABITUS • PERFORMANCE • EVOLUÇÃO
            </p>

            <h1>
              Seu objetivo.
              <br />
              Sua rotina.
              <br />
              <span>Sua evolução.</span>
            </h1>

            <p className="descricao">
              Encontre produtos para acompanhar sua rotina,
              seus treinos e seus objetivos.
            </p>

            <div className="hero-botoes">

              <a href="#produtos" className="botao">
                Ver produtos
              </a>

              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="botao botao-secundario"
              >
                Falar no WhatsApp
              </a>

            </div>

          </div>

          <div className="hero-destaque">

            <div className="hero-card">
              <img src={produto1} alt="Produto Habitus" />
            </div>

          </div>

        </section>


        {/* PRODUTOS */}
        <section id="produtos" className="produtos">

          <div className="titulo-secao">
            <p className="subtitulo">NOSSOS DESTAQUES</p>

            <h2>
              Produtos Habitus
            </h2>

            <p>
              Confira alguns dos produtos disponíveis
              em nossa loja.
            </p>
          </div>


          <div className="produtos-grid">


            {/* PRODUTO 1 */}
            <article className="produto">

              <div className="produto-imagem">
                <img
                  src={produto1}
                  alt="Produto Habitus 1"
                />
              </div>

              <div className="produto-info">

                <span className="categoria">
                  DESTAQUE
                </span>

                <h3>
                  Produto Habitus
                </h3>

                <p>
                  Qualidade e praticidade para
                  acompanhar sua rotina.
                </p>

                <strong>
                  Consulte o preço
                </strong>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="produto-botao"
                >
                  Comprar pelo WhatsApp
                </a>

              </div>

            </article>


            {/* PRODUTO 2 */}
            <article className="produto">

              <div className="produto-imagem">
                <img
                  src={produto2}
                  alt="Produto Habitus 2"
                />
              </div>

              <div className="produto-info">

                <span className="categoria">
                  MAIS VENDIDO
                </span>

                <h3>
                  Produto Habitus
                </h3>

                <p>
                  Uma opção para quem busca
                  evolução e performance.
                </p>

                <strong>
                  Consulte o preço
                </strong>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="produto-botao"
                >
                  Comprar pelo WhatsApp
                </a>

              </div>

            </article>


            {/* PRODUTO 3 */}
            <article className="produto">

              <div className="produto-imagem">
                <img
                  src={produto3}
                  alt="Produto Habitus 3"
                />
              </div>

              <div className="produto-info">

                <span className="categoria">
                  NOVIDADE
                </span>

                <h3>
                  Produto Habitus
                </h3>

                <p>
                  Produto pensado para fazer
                  parte da sua rotina.
                </p>

                <strong>
                  Consulte o preço
                </strong>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="produto-botao"
                >
                  Comprar pelo WhatsApp
                </a>

              </div>

            </article>

          </div>

        </section>


        {/* CATEGORIAS */}
        <section id="categorias" className="categorias">

          <div className="titulo-secao">

            <p className="subtitulo">
              ENCONTRE O QUE PRECISA
            </p>

            <h2>
              Categorias
            </h2>

          </div>


          <div className="categorias-grid">

            <div className="categoria-card">
              <span>01</span>
              <h3>Performance</h3>
              <p>
                Produtos para acompanhar
                seus treinos.
              </p>
            </div>

            <div className="categoria-card">
              <span>02</span>
              <h3>Proteínas</h3>
              <p>
                Opções para complementar
                sua alimentação.
              </p>
            </div>

            <div className="categoria-card">
              <span>03</span>
              <h3>Energia</h3>
              <p>
                Produtos para sua rotina
                e seus objetivos.
              </p>
            </div>

            <div className="categoria-card">
              <span>04</span>
              <h3>Bem-estar</h3>
              <p>
                Cuide da sua rotina
                todos os dias.
              </p>
            </div>

          </div>

        </section>


        {/* SOBRE */}
        <section id="sobre" className="sobre">

          <div className="sobre-conteudo">

            <div>

              <p className="subtitulo">
                SOBRE A HABITUS
              </p>

              <h2>
                Mais que um produto.
                <br />
                Um estilo de vida.
              </h2>

            </div>

            <div className="sobre-texto">

              <p>
                A Habitus nasceu para acompanhar
                pessoas que buscam evolução,
                disciplina e qualidade de vida.
              </p>

              <p>
                Nosso objetivo é oferecer produtos
                que façam sentido para sua rotina
                e para os seus objetivos.
              </p>

            </div>

          </div>

        </section>


        {/* INSTAGRAM */}
        <section className="instagram-secao">

          <div>

            <p className="subtitulo">
              ACOMPANHE A HABITUS
            </p>

            <h2>
              Siga nosso Instagram
            </h2>

            <p>
              Acompanhe novidades, produtos,
              conteúdos e muito mais.
            </p>

            <a
              href="https://www.instagram.com/habitusfit_/"
              target="_blank"
              rel="noreferrer"
              className="botao"
            >
              @habitusfit_
            </a>

          </div>

        </section>


        {/* CONTATO */}
        <section id="contato" className="contato">

          <p className="subtitulo">
            FALE CONOSCO
          </p>

          <h2>
            Pronto para conhecer a Habitus?
          </h2>

          <p>
            Entre em contato conosco e descubra
            nossos produtos.
          </p>

          <div className="contato-botoes">

            <a
              href="https://www.instagram.com/habitusfit_/"
              target="_blank"
              rel="noreferrer"
              className="botao"
            >
              Instagram
            </a>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="botao botao-secundario"
            >
              WhatsApp
            </a>

          </div>

        </section>

      </main>


      {/* RODAPÉ */}
      <footer>

        <div className="footer-logo">
          HABITUS
          <span>FIT</span>
        </div>

        <p>
          © 2026 Habitus. Todos os direitos reservados.
        </p>

        <a
          href="https://www.instagram.com/habitusfit_/"
          target="_blank"
          rel="noreferrer"
        >
          @habitusfit_
        </a>

      </footer>

    </div>
  )
}

export default App
