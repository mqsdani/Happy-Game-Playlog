"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconeBusca } from "./Icones";

export function Marca() {
  return (
    <Link href="/" className="text-2xl font-bold uppercase">
      Play<span className="text-roxo">Log</span>
    </Link>
  );
}

export default function Header({ aoAbrirMenu }: { aoAbrirMenu: () => void }) {
  const router = useRouter();
  const [busca, setBusca] = useState("");

  function buscar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const termo = busca.trim();
    router.push(termo ? `/jogos?q=${encodeURIComponent(termo)}` : "/jogos");
  }

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center gap-4 bg-fundo px-4 sm:px-6">
      <button
        type="button"
        onClick={aoAbrirMenu}
        aria-label="Abrir menu de navegacao"
        className="rounded-lg border border-white/20 p-2 text-texto hover:bg-white/10 lg:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <Marca />

      <form
        role="search"
        onSubmit={buscar}
        className="ml-auto flex w-full max-w-[300px] items-center gap-2 rounded-lg border border-painel bg-painel px-3 py-2 focus-within:border-roxo"
      >
        <IconeBusca />
        <label htmlFor="campoBuscaTopo" className="sr-only">
          Pesquisar jogos
        </label>
        <input
          id="campoBuscaTopo"
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Pesquisar jogos, listas, usuarios..."
          className="w-full bg-transparent text-sm text-texto outline-none placeholder:text-texto/70"
        />
      </form>

      <Link href="/perfil" aria-label="Meu perfil" className="shrink-0">
        <img src="/assets/avatar_placeholder.png" alt="Avatar do usuario" className="h-8 w-8 rounded-full object-cover" />
      </Link>
    </header>
  );
}
