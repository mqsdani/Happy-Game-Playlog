'use client';

import { useState, useEffect } from 'react';
import GameCard from '@/components/GameCard';
import { filtrarJogos, ordenarJogos } from '@/utils/catalogo';
export default function Jogos() {
  const [jogos, setJogos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [busca, setBusca] = useState('');
  const [ordem, setOrdem] = useState('padrao');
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
  const jogosVisiveis = ordenarJogos(filtrarJogos(jogos, busca), ordem);
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Jogos</h1>
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="search"
          placeholder="Buscar por nome ou desenvolvedora"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-white"
          aria-label="Buscar jogos"
        />
        <select
          value={ordem}
          onChange={(e) => setOrdem(e.target.value)}
          className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-white"
          aria-label="Ordenar jogos"
        >
          <option value="padrao">Relevância</option>
          <option value="nota">Maior nota</option>
          <option value="ano">Mais recentes</option>
          <option value="titulo">Nome (A–Z)</option>
        </select>
      </div>
      {carregando && <p className="text-zinc-400">Carregando jogos...</p>}

      {erro && <p className="text-red-400">{erro}</p>}

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {jogosVisiveis.map((jogo) => (
          <GameCard key={jogo.id} jogo={jogo} />
        ))}
      </section>
            {!carregando && jogosVisiveis.length === 0 && !erro && (
        <p className="text-zinc-400 mt-6">Nenhum jogo encontrado.</p>
      )}
    </main>
  );
}