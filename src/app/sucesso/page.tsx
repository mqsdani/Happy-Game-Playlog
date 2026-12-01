"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { lerUsuario } from "@/lib/usuario";

export default function PaginaSucesso() {
  const [nome, setNome] = useState<string | null>(null);

  useEffect(() => {
    setNome(lerUsuario()?.nome ?? null);
  }, []);

  return (
    <section className="flex flex-col items-center p-10 text-center">
      <h1 className="mb-2 text-3xl font-bold text-white">Sucesso!</h1>
      <p className="mb-2">Operacao realizada com sucesso.</p>
      {nome && <p className="mb-4">Bem-vindo(a) ao PlayLog, {nome}!</p>}
      <Link href="/perfil" className="rounded-full bg-roxo px-5 py-2.5 font-bold text-white hover:bg-roxo-escuro">
        Ir para o meu perfil
      </Link>
    </section>
  );
}
