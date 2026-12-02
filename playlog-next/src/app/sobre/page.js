
import Link from 'next/link';

export default function Sobre() {
  return (
    <main className="p-8 text-white" id="conteudo">
      <div className="max-w-4xl mx-auto">

        <nav aria-label="Você está em" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-zinc-400">
            <li>
              <Link href="/" className="hover:text-pink-500">
                Início
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-pink-500" aria-current="page">
              Sobre
            </li>
          </ol>
        </nav>

        <h1 className="text-3xl font-bold mb-8">
          Sobre o <span className="text-pink-500">PlayLog</span>
        </h1>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-purple-400 mb-3">
            O que é
          </h2>
          <p className="text-zinc-300 leading-relaxed">
            O Playlog é uma comunidade criada para quem gosta de jogos
            eletrônicos e quer descobrir novos títulos, acompanhar
            informações sobre games e compartilhar experiências com
            outros jogadores, com destaque para jogos desenvolvidos
            no Brasil.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-purple-400 mb-3">
            Como surgiu
          </h2>
          <p className="text-zinc-300 leading-relaxed">
            O projeto nasceu a partir da proposta Happy Game,
            desenvolvida na disciplina de Sistemas de Informação
            da FIAP. A ideia foi criar uma aplicação simples,
            visual e voltada ao universo gamer, valorizando
            também a produção nacional de jogos.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-purple-400 mb-3">
            Para que serve
          </h2>
          <p className="text-zinc-300 leading-relaxed">
            No Playlog, o usuário pode explorar jogos, consultar
            informações, acompanhar atividades da comunidade e
            organizar sua própria experiência com os games,
            além de conhecer melhor títulos brasileiros.
          </p>
        </section>

        <p className="text-center text-pink-500 font-bold text-lg mt-10">
          Descubra. Jogue. Compartilhe.
        </p>

      </div>
    </main>
  );
}
