import type { ChaveIcone } from "@/lib/navegacao";

const base = { viewBox: "0 0 24 24", className: "h-5 w-5 shrink-0", "aria-hidden": true } as const;

export function Icone({ nome }: { nome: ChaveIcone }) {
  switch (nome) {
    case "inicio":
      return (
        <svg {...base}>
          <path d="M4 11 L12 4 L20 11 V20 H4 Z" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "jogos":
      return (
        <svg {...base}>
          <rect x="3" y="9" width="18" height="8" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="8" cy="13" r="1.4" fill="currentColor" />
          <circle cx="16" cy="13" r="1.4" fill="currentColor" />
        </svg>
      );
    case "listas":
      return (
        <svg {...base}>
          <rect x="4" y="5" width="16" height="3" rx="1" fill="currentColor" />
          <rect x="4" y="10.5" width="16" height="3" rx="1" fill="currentColor" />
          <rect x="4" y="16" width="16" height="3" rx="1" fill="currentColor" />
        </svg>
      );
          case "sobre":
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="12" y1="11" x2="12" y2="17" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="7.5" r="1.2" fill="currentColor" />
        </svg>
      );
    case "perfil":
    case "cadastro":
      return (
        <svg {...base}>
          <circle cx="12" cy={nome === "perfil" ? 8 : 9} r="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M5 20 a7 7 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}

export function IconeBusca() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden="true">
      <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
      <line x1="14" y1="14" x2="18" y2="18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
