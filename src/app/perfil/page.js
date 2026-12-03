'use client';

import { useState, useEffect } from 'react';
import { lerUsuario } from '@/lib/usuario';
import { progressoDoJogador } from '@/utils/nivel';

const estatisticas = [
  { rotulo: 'Jogos jogados', valor: 18 },
  { rotulo: 'Quero jogar', valor: 7 },
  { rotulo: 'Reviews', valor: 12 },
  { rotulo: 'Listas', valor: 5 },
];

export default function Perfil() {
  const [nome, setNome] = useState('Jogador123');

  useEffect(() => {
    const usuario = lerUsuario();
    if (usuario) {
      setNome(usuario.nome);
    }
  }, []);

  const progresso = progressoDoJogador(estatisticas[0].valor);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <section className="bg-painel rounded-xl p-6 mb-6 flex items-center gap-5">
        <img
          src="/assets/avatar_placeholder.png"
          alt={`Foto de perfil de ${nome}`}
          className="w-20 h-20 rounded-full"
        />
        <div>
          <h1 className="text-2xl font-bold text-white">{nome}</h1>
          <p className="text-texto">Membro da comunidade PlayLog</p>
        </div>
      </section>

      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {estatisticas.map((item) => (
          <div key={item.rotulo} className="bg-painel rounded-xl p-4 text-center">
            <strong className="block text-2xl text-white">{item.valor}</strong>
            <span className="text-sm text-texto">{item.rotulo}</span>
          </div>
        ))}
      </section>

      <section className="bg-painel rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white">Meu progresso</h2>
            <p className="text-sm text-texto">Continue jogando para subir de nível!</p>
          </div>
          <div className="text-center">
            <span className="block text-xs text-texto">NÍVEL</span>
            <strong className="text-3xl text-roxo">{progresso.nivel}</strong>
          </div>
        </div>

        <p className="text-white font-semibold">{progresso.xp} XP</p>
        <p className="text-sm text-texto mb-3">
          {progresso.faltam} XP para o próximo nível
        </p>

        <div
          className="h-3 w-full rounded-full bg-fundo"
          role="progressbar"
          aria-label="Progresso para o próximo nível"
          aria-valuenow={progresso.percentual}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-3 rounded-full bg-verde"
            style={{ width: `${progresso.percentual}%` }}
          />
        </div>
        <p className="text-sm text-texto mt-2">{progresso.percentual}% concluído</p>
      </section>
    </div>
  );
}