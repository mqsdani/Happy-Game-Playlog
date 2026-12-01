"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

// Layout comum a todas as paginas: topo + menu lateral + conteudo + rodape.
export default function AppShell({ children }: { children: React.ReactNode }) {
  const [menuAberto, setMenuAberto] = useState(false);
  const caminho = usePathname();

  // fecha o menu (celular) ao trocar de pagina
  useEffect(() => {
    setMenuAberto(false);
  }, [caminho]);

  // Esc fecha o menu
  useEffect(() => {
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuAberto(false);
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-roxo focus:px-3 focus:py-2 focus:text-white"
      >
        Pular para o conteudo
      </a>
      <Header aoAbrirMenu={() => setMenuAberto(true)} />
      <div className="flex flex-1">
        <Sidebar aberto={menuAberto} aoFechar={() => setMenuAberto(false)} />
        <main id="conteudo" className="min-w-0 flex-1">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}
