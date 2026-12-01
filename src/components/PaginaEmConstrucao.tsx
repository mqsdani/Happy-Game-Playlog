// Pagina provisoria para as telas que ainda serao feitas pelo grupo.
export default function PaginaEmConstrucao({ titulo, responsavel }: { titulo: string; responsavel?: string }) {
  return (
    <section className="p-6">
      <h1 className="mb-2 text-3xl font-bold text-white">{titulo}</h1>
      <p>Esta pagina ainda esta em construcao{responsavel ? ` (${responsavel})` : ""}.</p>
    </section>
  );
}
