"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CampoFormulario from "./CampoFormulario";
import LoginModal from "./LoginModal";
import Toast, { useToast } from "./Toast";
import { salvarUsuario } from "@/lib/usuario";
import {
  CAMPOS_CADASTRO,
  REQUISITOS_SENHA,
  avaliarSenha,
  listarErros,
  validarCampo,
  type CampoCadastro,
  type ValoresCadastro,
} from "@/lib/validacao";

const ID_CAMPO: Record<CampoCadastro, string> = {
  usuario: "usuario",
  email: "email",
  senha: "senha",
  confirmarSenha: "confirmar-senha",
  termos: "termos",
};

const VALORES_INICIAIS: ValoresCadastro = { usuario: "", email: "", senha: "", confirmarSenha: "", termos: false };

type Tocados = Partial<Record<CampoCadastro, boolean>>;

function BotaoMostrar({ visivel, aoAlternar, alvo }: { visivel: boolean; aoAlternar: () => void; alvo: string }) {
  return (
    <button
      type="button"
      onClick={aoAlternar}
      aria-pressed={visivel}
      aria-controls={alvo}
      className="rounded-r-xl border-2 border-transparent bg-fundo px-3.5 text-[13px] font-semibold text-texto hover:text-white"
    >
      {visivel ? "Ocultar" : "Mostrar"}
    </button>
  );
}

export default function CadastroForm() {
  const router = useRouter();
  const { toast, mostrar } = useToast();
  const [valores, setValores] = useState<ValoresCadastro>(VALORES_INICIAIS);
  const [tocados, setTocados] = useState<Tocados>({});
  const [verSenha, setVerSenha] = useState(false);
  const [verConfirmar, setVerConfirmar] = useState(false);
  const [loginAberto, setLoginAberto] = useState(false);

  // a mensagem de erro aparece em tempo real, assim que o campo foi mexido
  const erro = (campo: CampoCadastro) => (tocados[campo] ? validarCampo(campo, valores) : null);
  const valido = (campo: CampoCadastro) => !!tocados[campo] && validarCampo(campo, valores) === null;

  function alterar<K extends CampoCadastro>(campo: K, valor: ValoresCadastro[K]) {
    setValores((v) => ({ ...v, [campo]: valor }));
    setTocados((t) => ({ ...t, [campo]: true }));
  }
  const sair = (campo: CampoCadastro) => setTocados((t) => ({ ...t, [campo]: true }));

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // nada de dados na URL
    const todos: Tocados = {};
    for (let i = 0; i < CAMPOS_CADASTRO.length; i++) {
      todos[CAMPOS_CADASTRO[i]] = true;
    }
    setTocados(todos);

    const erros = listarErros(valores);
    if (erros.length > 0) {
      document.getElementById(ID_CAMPO[erros[0].campo])?.focus();
      mostrar(
        `Corrija ${erros.length} ${erros.length === 1 ? "campo destacado" : "campos destacados"} para continuar.`,
        "erro",
      );
      return;
    }

    salvarUsuario({ nome: valores.usuario.trim() });
    router.push("/sucesso");
  }

  const forca = avaliarSenha(valores.senha);
  const corBarra = forca.porcentagem < 60 ? "bg-red-600" : forca.porcentagem < 100 ? "bg-amber-400" : "bg-green-500";
  const erroTermos = erro("termos");

  return (
    <div className="relative z-10 w-full max-w-[420px] rounded-xl bg-painel p-8 text-center">
      <h1 className="mb-2 text-[28px] font-bold text-white">
        Crie sua <span className="text-roxo">Conta</span>
      </h1>
      <p className="mb-6 text-sm">Faca parte da comunidade PlayLog e comece a registrar seus jogos</p>

      <form onSubmit={enviar} noValidate aria-label="Formulario de cadastro">
        <CampoFormulario
          id={ID_CAMPO.usuario}
          rotulo="Nome de usuario"
          value={valores.usuario}
          onChange={(v) => alterar("usuario", v)}
          onBlur={() => sair("usuario")}
          erro={erro("usuario")}
          valido={valido("usuario")}
          autoComplete="username"
          maxLength={40}
        />

        <CampoFormulario
          id={ID_CAMPO.email}
          rotulo="E-mail"
          type="email"
          value={valores.email}
          onChange={(v) => alterar("email", v)}
          onBlur={() => sair("email")}
          erro={erro("email")}
          valido={valido("email")}
          autoComplete="email"
        />

        <CampoFormulario
          id={ID_CAMPO.senha}
          rotulo="Senha"
          type={verSenha ? "text" : "password"}
          value={valores.senha}
          onChange={(v) => alterar("senha", v)}
          onBlur={() => sair("senha")}
          erro={erro("senha")}
          valido={valido("senha")}
          autoComplete="new-password"
          descricao="requisitosSenha"
          extra={<BotaoMostrar visivel={verSenha} aoAlternar={() => setVerSenha((v) => !v)} alvo={ID_CAMPO.senha} />}
        >
          <div
            role="progressbar"
            aria-label="Forca da senha"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={forca.porcentagem}
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-fundo"
          >
            <div className={`h-full transition-all ${corBarra}`} style={{ width: `${forca.porcentagem}%` }} />
          </div>
          <ul id="requisitosSenha" className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1 text-xs">
            {REQUISITOS_SENHA.map((r) => {
              const ok = forca.detalhes[r.id];
              return (
                <li key={r.id} className={ok ? "text-verde" : "opacity-85"}>
                  <span className="inline-block w-3 text-center" aria-hidden="true">
                    {ok ? "✓" : "•"}
                  </span>{" "}
                  {r.rotulo}
                </li>
              );
            })}
          </ul>
        </CampoFormulario>

        <CampoFormulario
          id={ID_CAMPO.confirmarSenha}
          rotulo="Confirmar senha"
          type={verConfirmar ? "text" : "password"}
          value={valores.confirmarSenha}
          onChange={(v) => alterar("confirmarSenha", v)}
          onBlur={() => sair("confirmarSenha")}
          erro={erro("confirmarSenha")}
          valido={valido("confirmarSenha")}
          autoComplete="new-password"
          extra={
            <BotaoMostrar
              visivel={verConfirmar}
              aoAlternar={() => setVerConfirmar((v) => !v)}
              alvo={ID_CAMPO.confirmarSenha}
            />
          }
        />

        <div className="mb-4 text-left">
          <label className="mb-1 flex items-start gap-2 text-[13px]">
            <input
              id={ID_CAMPO.termos}
              type="checkbox"
              checked={valores.termos}
              onChange={(e) => alterar("termos", e.target.checked)}
              onBlur={() => sair("termos")}
              aria-invalid={erroTermos ? true : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 accent-roxo"
            />
            <span>
              Concordo com os{" "}
              <button
                type="button"
                onClick={() => mostrar("Termos de uso em breve.", "aviso")}
                className="font-semibold text-roxo hover:underline"
              >
                termos de uso
              </button>{" "}
              e{" "}
              <button
                type="button"
                onClick={() => mostrar("Politica de privacidade em breve.", "aviso")}
                className="font-semibold text-roxo hover:underline"
              >
                politica de privacidade
              </button>
            </span>
          </label>
          {erroTermos && <p className="text-[13px] text-erro">{erroTermos}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-roxo py-3 text-base font-bold text-white transition-colors hover:bg-roxo-escuro active:bg-roxo-profundo focus-visible:ring-4 focus-visible:ring-roxo/30 focus-visible:outline-none"
        >
          Criar conta
        </button>
      </form>

      <div className="relative mt-6 mb-4 border-t border-fundo text-center">
        <span className="relative -top-2.5 bg-painel px-2.5 text-[13px]">ou cadastre-se com</span>
      </div>

      <div className="mb-5 flex justify-center gap-4">
        {[
          { nome: "Google", img: "google_logo.png" },
          { nome: "PlayStation", img: "playstation_logo.png" },
          { nome: "Xbox", img: "xbox_logo.png" },
        ].map((r) => (
          <button
            key={r.nome}
            type="button"
            aria-label={`Cadastrar com ${r.nome}`}
            onClick={() => mostrar(`Cadastro com ${r.nome} em breve.`, "aviso")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white hover:brightness-95"
          >
            <img src={`/assets/${r.img}`} alt="" className="h-[22px] w-[22px]" />
          </button>
        ))}
      </div>

      <p className="text-sm">
        Ja tem uma conta?{" "}
        <button type="button" onClick={() => setLoginAberto(true)} className="font-semibold text-roxo hover:underline">
          Entrar
        </button>
      </p>

      {loginAberto && <LoginModal aoFechar={() => setLoginAberto(false)} />}
      <Toast toast={toast} />
    </div>
  );
}
