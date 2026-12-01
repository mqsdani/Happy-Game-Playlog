"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import CampoFormulario from "./CampoFormulario";
import { validarEmail, validarSenhaLogin } from "@/lib/validacao";

// Janela "Entrar" aberta pelo link "Ja tem uma conta?" do cadastro.
export default function LoginModal({ aoFechar }: { aoFechar: () => void }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [tocados, setTocados] = useState({ email: false, senha: false });
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.getElementById("loginEmail")?.focus();
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") aoFechar();
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aoFechar]);

  const erroEmail = tocados.email ? validarEmail(email) : null;
  const erroSenha = tocados.senha ? validarSenhaLogin(senha) : null;

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTocados({ email: true, senha: true });
    if (validarEmail(email) || validarSenhaLogin(senha)) {
      document.getElementById(validarEmail(email) ? "loginEmail" : "loginSenha")?.focus();
      return;
    }
    router.push("/");
  }

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) aoFechar();
      }}
    >
      <div
        ref={caixa}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tituloLogin"
        className="w-full max-w-sm rounded-xl bg-painel p-6 text-texto"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="tituloLogin" className="text-xl font-bold text-white">
            Entrar
          </h2>
          <button type="button" onClick={aoFechar} aria-label="Fechar" className="rounded p-1 hover:bg-white/10">
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form onSubmit={enviar} noValidate>
          <CampoFormulario
            id="loginEmail"
            rotulo="E-mail"
            type="email"
            value={email}
            onChange={(v) => {
              setEmail(v);
              setTocados((t) => ({ ...t, email: true }));
            }}
            onBlur={() => setTocados((t) => ({ ...t, email: true }))}
            erro={erroEmail}
            valido={tocados.email && !erroEmail}
            autoComplete="email"
          />
          <CampoFormulario
            id="loginSenha"
            rotulo="Senha"
            type="password"
            value={senha}
            onChange={(v) => {
              setSenha(v);
              setTocados((t) => ({ ...t, senha: true }));
            }}
            onBlur={() => setTocados((t) => ({ ...t, senha: true }))}
            erro={erroSenha}
            valido={tocados.senha && !erroSenha}
            autoComplete="current-password"
          />
          <div className="mt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={aoFechar}
              className="rounded-full border border-roxo px-4 py-2 font-semibold text-roxo hover:bg-roxo hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-full bg-verde px-4 py-2 font-semibold text-fundo hover:brightness-110"
            >
              Entrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
