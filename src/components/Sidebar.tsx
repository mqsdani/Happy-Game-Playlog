"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icone } from "./Icones";
import { MENU, paginaAtiva } from "@/lib/navegacao";

interface Props {
  aberto: boolean;
  aoFechar: () => void;
}

export default function Sidebar({ aberto, aoFechar }: Props) {
  const caminho = usePathname();

  return (
    <>
      {/* fundo escuro que fecha o menu no celular */}
      <div
        onClick={aoFechar}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity lg:hidden ${
          aberto ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id="menuLateral"
        aria-label="Menu lateral"
        className={`fixed inset-y-0 left-0 z-50 w-[280px] max-w-full transform overflow-y-auto bg-painel p-4 transition-transform duration-200
          lg:sticky lg:top-[72px] lg:z-20 lg:h-[calc(100vh-72px)] lg:w-[250px] lg:shrink-0 lg:translate-x-0 lg:bg-transparent lg:p-4 lg:pr-0
          ${aberto ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3 lg:hidden">
          <h2 className="text-lg font-bold">Menu</h2>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar menu"
            className="rounded-lg p-1 text-texto hover:bg-white/10"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav aria-label="Navegacao principal">
          <ul className="space-y-1">
            {MENU.map((item) => {
              const ativo = paginaAtiva(caminho, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={ativo ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                      ativo ? "bg-roxo text-fundo" : "hover:bg-white/10"
                    }`}
                  >
                    <Icone nome={item.icone} />
                    {item.rotulo}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-4 rounded-lg bg-painel p-4">
          <img src="/assets/controller.png" alt="" className="mb-3 h-12 w-12 object-contain" />
          <h2 className="mb-2 text-xl leading-snug font-bold">Descubra. Jogue. Compartilhe.</h2>
          <p className="mb-4 text-sm">Mais que um catalogo, uma comunidade de jogadores.</p>
          <Link
            href="/cadastro"
            className="inline-block rounded-full border border-roxo px-4 py-1.5 text-sm font-semibold text-roxo transition-colors hover:bg-roxo hover:text-white"
          >
            Saiba mais
          </Link>
        </div>
      </aside>
    </>
  );
}
