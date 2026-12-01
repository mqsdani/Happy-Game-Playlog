
export default function Sobre() {
  return (
    <main className="about-main" id="conteudo">
      <div className="about-content">

        <nav aria-label="Você está em">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/">Início</a>
            </li>
            <li
              className="breadcrumb-item active"
              aria-current="page"
            >
              Sobre
            </li>
          </ol>
        </nav>

        <h1>
          Sobre o <span className="brand-accent">PlayLog</span>
        </h1>

        <section>
          <h2>O que é</h2>
          <p>
            O Playlog é uma comunidade criada para quem gosta de jogos
            eletrônicos e quer descobrir novos títulos, acompanhar
            informações sobre games e compartilhar experiências com
            outros jogadores, com destaque para jogos desenvolvidos
            no Brasil.
          </p>
        </section>

        <section>
          <h2>Como surgiu</h2>
          <p>
            O projeto nasceu a partir da proposta Happy Game,
            desenvolvida na disciplina de Sistemas de Informação
            da FIAP. A ideia foi criar uma aplicação simples,
            visual e voltada ao universo gamer, valorizando
            também a produção nacional de jogos.
          </p>
        </section>

        <section>
          <h2>Para que serve</h2>
          <p>
            No Playlog, o usuário pode explorar jogos, consultar
            informações, acompanhar atividades da comunidade e
            organizar sua própria experiência com os games,
            além de conhecer melhor títulos brasileiros.
          </p>
        </section>

        <p className="about-tagline">
          Descubra. Jogue. Compartilhe.
        </p>

      </div>
    </main>
  );
}
