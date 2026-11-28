export default function GameCard({ jogo }) {
    return (
        <article className="flex flex-col bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-purple-500 transition">
            <img
                src={jogo.capa}
                alt={`Capa do jogo ${jogo.titulo}`}
                className="w-full h-48 object-cover"
            />

            <div className="p-4 flex flex-col flex-1">
                <h2 className="text-lg font-bold text-white">{jogo.titulo}</h2>
                <p className="text-sm text-zinc-400">
                    {jogo.desenvolvedora} · {jogo.ano ?? 'Em breve'}
                </p>

                <ul className="flex flex-wrap gap-2 mt-3">
                    {jogo.tags.map((tag) => (
                        <li key={tag} className="text-xs bg-purple-700 text-white px-2 py-1 rounded-full">
                            {tag}
                        </li>
                    ))}
                </ul>

                {jogo.nota && (
                    <p className="mt-3 text-green-400 font-semibold">★ {jogo.nota}</p>
                )}
                {jogo.descricao && (
                    <p className="mt-3 text-sm text-zinc-300 line-clamp-3">{jogo.descricao}</p>
                )}

                <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-white font-semibold">
                                   {jogo.preco ?? (jogo.linkSteam ? 'Em breve' : 'Fora da Steam')}
                    </span>

                    {jogo.linkSteam && (
                        <a
                            href={jogo.linkSteam}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-green-400 hover:underline"
                        >
                            Ver na Steam
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}