// Mosaico de capas atras do formulario de cadastro. As imagens ficam em public/assets.
// Se algum arquivo ainda nao estiver na pasta, o quadrado fica so roxo (sem imagem quebrada).
const CAPAS = [
  "171_cover.jpg",
  "dodgeball_cover.jpeg",
  "unsighted_cover.jpeg",
  "9kings_cover.jpeg",
  "no_place_for_bravery_cover.jpeg",
  "enigma_do_medo_cover.jpg",
  "em_busca_dos_tesouros_cover.jpeg",
  "chroma_squad_cover.jpeg",
  "arida_cover.jpeg",
  "relic_hunters_cover.jpeg",
  "dandara_cover.jpeg",
  "gaucho_cover.jpeg",
  "relicta_cover.jpeg",
  "arida2_cover.jpeg",
  "the_last_night_mary_cover.jpeg",
  "fobia_cover.jpg",
  "monica_cover.jpeg",
];

const QUANTIDADE = 32;

export default function FundoCapas() {
  const quadrados = [];
  for (let i = 0; i < QUANTIDADE; i++) {
    quadrados.push(CAPAS[i % CAPAS.length]);
  }
  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 bg-roxo">
      <div className="grid h-full grid-cols-4 grid-rows-8 md:grid-cols-8 md:grid-rows-4">
        {quadrados.map((arquivo, i) => (
          <div
            key={i}
            className="bg-cover bg-center opacity-80 mix-blend-multiply"
            style={{ backgroundImage: `url(/assets/${arquivo})` }}
          />
        ))}
      </div>
    </div>
  );
}
