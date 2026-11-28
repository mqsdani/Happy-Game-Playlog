'use client';

import { useState, useEffect } from 'react';
import GameCard from '@/components/GameCard';
export default function Jogos() {
  const [jogos, setJogos] = useState([]);

  useEffect(() => {
    async function carregarJogos() {
      const resposta = await fetch('/data/jogos.json');
      const dados = await resposta.json();
      setJogos(dados);
    }
    carregarJogos();
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Jogos</h1>
           <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {jogos.map((jogo) => (
          <GameCard key={jogo.id} jogo={jogo} />
        ))}
      </section>
    </main>
  );
}
