import { useId } from "react";

interface Props {
  id: string;
  rotulo: string;
  type?: string;
  value: string;
  onChange: (valor: string) => void;
  onBlur: () => void;
  erro: string | null;
  valido?: boolean;
  autoComplete?: string;
  maxLength?: number;
  /* botao "Mostrar/Ocultar" colado ao campo (usado nas senhas) */
  extra?: React.ReactNode;
  descricao?: string;
  children?: React.ReactNode;
}

export const classeCampo = (erro: boolean, valido: boolean, comExtra: boolean) =>
  [
    "w-full border-2 bg-texto px-3 py-2.5 text-[13.33px] text-fundo outline-none",
    "focus:bg-white focus:ring-4 focus:ring-roxo/30",
    comExtra ? "rounded-l-xl" : "rounded-xl",
    erro ? "border-red-600" : valido ? "border-verde" : "border-transparent focus:border-roxo",
  ].join(" ");

export default function CampoFormulario(p: Props) {
  const idErro = useId();
  return (
    <div className="mb-4 text-left">
      <label htmlFor={p.id} className="mb-1.5 block text-sm">
        {p.rotulo}
      </label>
      <div className="flex">
        <input
          id={p.id}
          type={p.type ?? "text"}
          value={p.value}
          onChange={(e) => p.onChange(e.target.value)}
          onBlur={p.onBlur}
          autoComplete={p.autoComplete}
          maxLength={p.maxLength}
          aria-invalid={p.erro ? true : undefined}
          aria-describedby={p.erro ? idErro : p.descricao}
          className={classeCampo(!!p.erro, !!p.valido, !!p.extra)}
        />
        {p.extra}
      </div>
      {p.erro && (
        <p id={idErro} className="mt-1 text-[13px] text-erro">
          {p.erro}
        </p>
      )}
      {p.children}
    </div>
  );
}
