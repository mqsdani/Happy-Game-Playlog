# PlayLog (Next.js + Tailwind CSS)

Reescrita do PlayLog em Next.js (App Router, TypeScript) com Tailwind CSS v4.

## Como rodar

```
npm install
npm run dev        # http://localhost:3000
npm run build      # gera a versao de producao
npm run start      # roda a versao de producao
```

Requer Node 20.9 ou mais novo.

## Estrutura

```
src/
  app/
    layout.tsx            layout raiz (usa o AppShell)
    globals.css           Tailwind + cores do PlayLog (@theme)
    page.tsx              Inicio (em construcao)
    jogos/ listas/ perfil/   paginas em construcao (cada integrante troca o conteudo)
    cadastro/page.tsx     pagina Cadastro
    sucesso/page.tsx      pagina para onde o cadastro redireciona
  components/
    AppShell.tsx          topo + menu lateral + conteudo + rodape (layout comum)
    Header.tsx            logo, busca e avatar
    Sidebar.tsx           menu lateral (fixo no desktop, gaveta no celular)
    Footer.tsx            rodape com os creditos do grupo
    CadastroForm.tsx      formulario de cadastro
    CampoFormulario.tsx   campo de texto com mensagem de erro
    LoginModal.tsx        janela "Entrar"
    FundoCapas.tsx        mosaico de capas atras do formulario
    Toast.tsx             avisos
  lib/
    navegacao.ts          itens do menu e creditos
    validacao.ts          regras de validacao e array de erros
    usuario.ts            usuario salvo no localStorage
public/assets/            imagens (capas, logos, avatar)
```

## Cores (Tailwind)

`bg-fundo` (#131314), `bg-painel` (#1f2225), `text-texto` (#babbbb), `text-roxo` / `bg-roxo` (#c228ff), `text-verde` (#59ff00), `text-erro` (#ff6b81). Estao definidas em `src/app/globals.css`.

## Como incluir uma pagina no menu

1. Crie `src/app/<nome>/page.tsx`.
2. Acrescente uma linha em `MENU` no arquivo `src/lib/navegacao.ts` (e um icone em `Icones.tsx`, se quiser).

## Capas dos jogos

Copie as imagens `*_cover.*` para `public/assets/`. O fundo do cadastro usa os nomes listados em `FundoCapas.tsx`; arquivos que ainda nao existem ficam so roxos.
