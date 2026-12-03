'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import GameCard from '@/components/GameCard';
import { ordenarJogos } from '@/utils/catalogo';

export default function Inicio() {
  const [destaques, setDestaques] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarDestaques() {
      try {
        let resposta = await fetch('/api/jogos');
        if (!resposta.ok) {
          resposta = await fetch('/data/jogos.json');
        }
        const jogos = await resposta.json();
        const maisBemAvaliados = ordenarJogos(jogos, 'nota');
        setDestaques(maisBemAvaliados.slice(0, 4));
      } catch {
        setDestaques([]);
      } finally {
        setCarregando(false);
      }
    }
    carregarDestaques();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <section className="bg-painel rounded-xl p-8 mb-10">
        <h1 className="text-3xl font-bold text-white mb-3">
          Bem-vindo ao <span className="text-roxo">PlayLog</span>
        </h1>
        <p className="text-texto mb-6 max-w-2xl">
          Descubra jogos, registre o que você já jogou e conheça títulos
          desenvolvidos no Brasil.
        </p>
        <Link
          href="/jogos"
          className="inline-block rounded-full bg-roxo px-5 py-2 font-semibold text-white hover:bg-roxo-escuro"
        >
          Ver todos os jogos
        </Link>
      </section>

      <h2 className="text-xl font-bold text-white mb-4">
        Destaques: <span className="text-verde">mais bem avaliados</span>
      </h2>

      {carregando && <p className="text-texto">Carregando destaques...</p>}

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {destaques.map((jogo) => (
          <GameCard key={jogo.id} jogo={jogo} />
        ))}
      </section>
    </div>
  );
}