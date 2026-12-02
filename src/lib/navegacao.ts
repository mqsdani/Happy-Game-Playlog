// Itens do menu lateral. Para incluir uma pagina nova no menu, basta acrescentar uma linha aqui.
export type ChaveIcone = "inicio" | "jogos" | "listas" | "perfil" | "cadastro" | "sobre";

export interface ItemMenu {
  href: string;
  rotulo: string;
  icone: ChaveIcone;
}

export const MENU: ItemMenu[] = [
  { href: "/", rotulo: "Inicio", icone: "inicio" },
  { href: "/jogos", rotulo: "Jogos", icone: "jogos" },
  { href: "/listas", rotulo: "Listas", icone: "listas" },
  { href: "/perfil", rotulo: "Perfil", icone: "perfil" },
  { href: "/cadastro", rotulo: "Cadastro", icone: "cadastro" },
  { href: "/sobre", rotulo: "Sobre", icone: "sobre" },
];

export function paginaAtiva(caminho: string, href: string): boolean {
  if (href === "/") {
    return caminho === "/";
  }
  return caminho === href || caminho.startsWith(href + "/");
}

export const CREDITOS = [
  "Arthur Danta Gonzales Felix - RM 576865",
  "Daniela Peres Marques Silveira - RM 575882",
  "Fabien Jean Benjamin Grolleau Lucena - RM 576715",
  "Pedro de Azevedo Melo Goncalves - RM 576401",
  "Vitor de Oliveira Rosas - RM 576045",
];
