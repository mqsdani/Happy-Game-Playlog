// Regras de validacao do cadastro e do login (funcoes puras, sem React).

export type CampoCadastro = "usuario" | "email" | "senha" | "confirmarSenha" | "termos";

export interface ValoresCadastro {
  usuario: string;
  email: string;
  senha: string;
  confirmarSenha: string;
  termos: boolean;
}

export interface ErroCampo {
  campo: CampoCadastro;
  mensagem: string;
}

export const CAMPOS_CADASTRO: CampoCadastro[] = ["usuario", "email", "senha", "confirmarSenha", "termos"];

/* ---------- senha ---------- */

export interface RequisitoSenha {
  id: string;
  rotulo: string;
  teste: (senha: string) => boolean;
}

export const REQUISITOS_SENHA: RequisitoSenha[] = [
  { id: "tamanho", rotulo: "8 caracteres ou mais", teste: (s) => s.length >= 8 },
  { id: "maiuscula", rotulo: "Letra maiuscula", teste: (s) => /[A-Z]/.test(s) },
  { id: "minuscula", rotulo: "Letra minuscula", teste: (s) => /[a-z]/.test(s) },
  { id: "numero", rotulo: "Numero", teste: (s) => /\d/.test(s) },
  { id: "especial", rotulo: "Caractere especial", teste: (s) => /[^A-Za-z0-9]/.test(s) },
];

export function avaliarSenha(senha: string) {
  const detalhes: Record<string, boolean> = {};
  let atendidos = 0;
  for (let i = 0; i < REQUISITOS_SENHA.length; i++) {
    const requisito = REQUISITOS_SENHA[i];
    const ok = requisito.teste(senha);
    detalhes[requisito.id] = ok;
    if (ok) {
      atendidos++;
    }
  }
  const total = REQUISITOS_SENHA.length;
  return { atendidos, total, detalhes, porcentagem: Math.round((atendidos / total) * 100) };
}

/* ---------- validacao campo a campo ---------- */

const REGEX_USUARIO = /^[A-Za-z0-9_.]+$/;
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarUsuario(valor: string): string | null {
  const v = valor.trim();
  if (v === "") return "O nome de usuario e obrigatorio.";
  if (v.length < 3) return "O nome de usuario deve ter no minimo 3 caracteres.";
  if (v.length > 30) return "O nome de usuario deve ter no maximo 30 caracteres.";
  if (!REGEX_USUARIO.test(v)) return "Use apenas letras, numeros, ponto ou underline (3 a 30 caracteres).";
  return null;
}

export function validarEmail(valor: string): string | null {
  const v = valor.trim();
  if (v === "") return "O e-mail e obrigatorio.";
  if (!REGEX_EMAIL.test(v)) return "Informe um e-mail valido, como nome@exemplo.com.";
  return null;
}

export function validarSenha(valor: string): string | null {
  if (valor === "") return "A senha e obrigatoria.";
  if (valor.length < 8) return "A senha deve ter no minimo 8 caracteres.";
  if (avaliarSenha(valor).atendidos < REQUISITOS_SENHA.length) {
    return "Use letra maiuscula, minuscula, numero e caractere especial.";
  }
  return null;
}

export function validarConfirmacao(senha: string, confirmacao: string): string | null {
  if (confirmacao === "") return "A confirmacao de senha e obrigatoria.";
  if (confirmacao !== senha) return "As senhas nao conferem.";
  return null;
}

export function validarTermos(aceito: boolean): string | null {
  return aceito ? null : "Voce precisa aceitar para continuar.";
}

export function validarCampo(campo: CampoCadastro, v: ValoresCadastro): string | null {
  switch (campo) {
    case "usuario":
      return validarUsuario(v.usuario);
    case "email":
      return validarEmail(v.email);
    case "senha":
      return validarSenha(v.senha);
    case "confirmarSenha":
      return validarConfirmacao(v.senha, v.confirmarSenha);
    case "termos":
      return validarTermos(v.termos);
  }
}

/* percorre os campos com for e devolve o array de erros: [{ campo, mensagem }] */
export function listarErros(valores: ValoresCadastro): ErroCampo[] {
  const erros: ErroCampo[] = [];
  for (let i = 0; i < CAMPOS_CADASTRO.length; i++) {
    const campo = CAMPOS_CADASTRO[i];
    const mensagem = validarCampo(campo, valores);
    if (mensagem !== null) {
      erros.push({ campo, mensagem });
    }
  }
  return erros;
}

/* login: so exige e-mail valido e senha preenchida (com o minimo de 8 caracteres) */
export function validarSenhaLogin(valor: string): string | null {
  if (valor === "") return "A senha e obrigatoria.";
  if (valor.length < 8) return "A senha deve ter no minimo 8 caracteres.";
  return null;
}
