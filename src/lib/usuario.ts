// Usuario salvo no navegador (mesma chave usada no site em HTML)
const CHAVE_USUARIO = "playlog_usuario";

export interface Usuario {
  nome: string;
}

export function salvarUsuario(usuario: Usuario): boolean {
  try {
    window.localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario));
    return true;
  } catch {
    return false;
  }
}

export function lerUsuario(): Usuario | null {
  try {
    const texto = window.localStorage.getItem(CHAVE_USUARIO);
    return texto ? (JSON.parse(texto) as Usuario) : null;
  } catch {
    return null;
  }
}
