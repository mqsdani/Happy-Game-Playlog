import { CREDITOS } from "@/lib/navegacao";

export default function Footer() {
  return (
    <footer className="border-t border-painel p-6 text-center text-[13px] text-texto/70">
      <p>PlayLog &mdash; site feito para fins educacionais em 2026.</p>
      <p className="mt-2 leading-relaxed">
        {CREDITOS.map((linha) => (
          <span key={linha} className="block">
            {linha}
          </span>
        ))}
      </p>
    </footer>
  );
}
