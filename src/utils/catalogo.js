export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function filtrarJogos(lista, busca) {
  const termo = normalizar(busca);
  if (termo === '') return lista;
  return lista.filter((jogo) =>
    normalizar(jogo.titulo).includes(termo) ||
    normalizar(jogo.desenvolvedora).includes(termo)
  );
}

export function ordenarJogos(lista, criterio) {
  const copia = [...lista];

  switch (criterio) {
    case 'nota':
      copia.sort((a, b) => (b.nota || 0) - (a.nota || 0));
      break;
    case 'ano':
      copia.sort((a, b) => (b.ano || 0) - (a.ano || 0));
      break;
    case 'titulo':
      copia.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
      break;
    default:
      break;
  }

  return copia;
}