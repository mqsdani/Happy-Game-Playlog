import jogosLocais from '../../../../public/data/jogos.json';

async function buscarNaSteam(appId) {
  const url = `https://store.steampowered.com/api/appdetails?appids=${appId}&cc=br&l=portuguese`;
  const resposta = await fetch(url);
  if (!resposta.ok) return null;
  const dados = await resposta.json();
  const item = dados[appId];
  if (!item || !item.success) return null;
  return item.data;
}

export async function GET() {
  const jogos = await Promise.all(
    jogosLocais.map(async (jogo) => {
      if (!jogo.steamAppId) return jogo;
      try {
        const steam = await buscarNaSteam(jogo.steamAppId);
        if (!steam) return jogo;
        return {
          ...jogo,
          descricao: steam.short_description,
          preco: steam.is_free ? 'Gratuito' : steam.price_overview?.final_formatted ?? null,
          linkSteam: `https://store.steampowered.com/app/${jogo.steamAppId}`,
        };
      } catch {
        return jogo;
      }
    })
  );
  return Response.json(jogos);
}