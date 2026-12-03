// XP e nível do jogador (lógica da Fase 3, agora com export)

// XP do jogador: XP(x) = 50x + 100
export function calcularXP(jogosRegistrados) {
  return 50 * jogosRegistrados + 100;
}

// XP total para chegar ao nível n: N(n) = 100n²
export function xpParaNivel(n) {
  return 100 * n * n;
}

// Nível atual: sobe enquanto o XP alcançar o próximo nível
export function calcularNivel(xp) {
  let nivel = 1;
  while (xpParaNivel(nivel + 1) <= xp) {
    nivel = nivel + 1;
  }
  return nivel;
}

// Dados para a barra de progresso do Perfil
export function progressoDoJogador(jogosRegistrados) {
  const xp = calcularXP(jogosRegistrados);
  const nivel = calcularNivel(xp);
  const inicio = xpParaNivel(nivel);
  const proximo = xpParaNivel(nivel + 1);
  return {
    xp: xp,
    nivel: nivel,
    faltam: proximo - xp,
    percentual: Math.round(((xp - inicio) / (proximo - inicio)) * 100),
  };
}