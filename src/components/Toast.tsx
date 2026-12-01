"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Tipo = "erro" | "aviso" | "sucesso";

export function useToast() {
  const [toast, setToast] = useState<{ texto: string; tipo: Tipo } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mostrar = useCallback((texto: string, tipo: Tipo = "aviso") => {
    setToast({ texto, tipo });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 4000);
  }, []);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return { toast, mostrar };
}

export default function Toast({ toast }: { toast: { texto: string; tipo: Tipo } | null }) {
  const cor = toast?.tipo === "erro" ? "border-erro" : toast?.tipo === "sucesso" ? "border-verde" : "border-roxo";
  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed right-4 bottom-4 z-[60]">
      {toast && (
        <div className={`rounded-lg border-l-4 ${cor} bg-painel px-4 py-3 text-sm text-white shadow-lg`}>{toast.texto}</div>
      )}
    </div>
  );
}
