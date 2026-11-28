'use client';

import { useState, useEffect } from 'react';
import GameCard from '@/components/GameCard';

export default function Jogos() {
  const [jogos, setJogos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarJogos() {
      try {
         let resposta = await fetch('/api/jogos');
        if (!resposta.ok) {
          resposta = await fetch('/data/jogos.json');
        }
        if (!resposta.ok) {
          throw new Error('Não foi possível carregar os jogos.');
        }
        const dados = await resposta.json();
        setJogos(dados);
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    }
    carregarJogos();
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Jogos</h1>

      {carregando && <p className="text-zinc-400">Carregando jogos...</p>}

      {erro && <p className="text-red-400">{erro}</p>}

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {jogos.map((jogo) => (
          <GameCard key={jogo.id} jogo={jogo} />
        ))}
      </section>
    </main>
  );
}