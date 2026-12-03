# PlayLog | Happy Game – Fase 4

Plataforma web para a comunidade gamer, com foco em jogos desenvolvidos no Brasil. Nesta fase, o PlayLog foi reconstruído em **Next.js (App Router)** com **Tailwind CSS v4**, componentes reutilizáveis e dados dinâmicos buscados na **Steam**.

Projeto acadêmico do curso de Sistemas de Informação da FIAP.

- Repositório: https://github.com/mqsdani/Happy-Game-Playlog (branch `fase-4`)
- Vídeo do pitch: https://youtu.be/UqCA-b5kk48

## Como rodar

Requer **Node.js 20.9 ou mais novo** (https://nodejs.org).

Na pasta do projeto, abra o terminal e rode:

```
npm install        # baixa as bibliotecas (só na primeira vez)
npm run dev        # liga o site
```

Depois abra **http://localhost:3000** no navegador.

Para a versão de produção:

```
npm run build
npm run start
```

> **Atenção:** a página Jogos busca o preço e a descrição dos jogos na Steam, por isso precisa de **internet**. Sem conexão, os jogos aparecem com os dados do arquivo local (`public/data/jogos.json`), sem preço e descrição.

> O site não abre clicando em um arquivo HTML: é um projeto Next.js e precisa ser ligado com os comandos acima.

## Páginas

| Página | Rota | Conteúdo |
|---|---|---|
| Início | `/` | Boas-vindas e os quatro jogos mais bem avaliados |
| Jogos | `/jogos` | Catálogo dos 17 jogos brasileiros com dados da Steam, busca e ordenação |
| Perfil | `/perfil` | Nome do usuário cadastrado, estatísticas e barra de XP e nível |
| Cadastro | `/cadastro` | Formulário com validação e força da senha |
| Sucesso | `/sucesso` | Confirmação do cadastro |
| Sobre | `/sobre` | Apresentação do projeto |
| Listas | `/listas` | Estrutura criada ("Em construção") |

## Estrutura

```
src/
  app/
    layout.tsx              layout raiz (usa o AppShell)
    globals.css             Tailwind + cores do PlayLog (@theme)
    page.js                 Início
    jogos/page.js           catálogo com fetch, async/await e useEffect
    perfil/page.js          perfil com nível e barra de XP
    cadastro/page.tsx       cadastro
    sucesso/page.tsx        confirmação do cadastro
    sobre/page.js           sobre o projeto
    listas/page.tsx         em construção
    api/jogos/route.js      rota que busca preço e descrição na Steam
  components/
    AppShell.tsx            topo + menu lateral + conteúdo + rodapé
    Header.tsx              logo, busca e avatar
    Sidebar.tsx             menu lateral (fixo no computador, gaveta no celular)
    Footer.tsx              rodapé com os créditos do grupo
    GameCard.js             card de jogo (Jogos e Início)
    CadastroForm.tsx        formulário de cadastro
    CampoFormulario.tsx     campo com mensagem de erro
    Icones.tsx              ícones do menu
    LoginModal.tsx          janela "Entrar"
    FundoCapas.tsx          mosaico de capas atrás do formulário
    PaginaEmConstrucao.tsx  aviso de página em construção
    Toast.tsx               avisos
  lib/
    navegacao.ts            itens do menu e créditos
    validacao.ts            regras de validação do cadastro
    usuario.ts              usuário salvo no navegador (localStorage)
  utils/
    catalogo.js             busca e ordenação dos jogos
    nivel.js                cálculo de XP e nível
public/
  data/jogos.json           catálogo próprio dos 17 jogos
  capas/                    capas usadas nos cards
  assets/                   imagens (capas, logos, avatar)
```

## Dados dos jogos

O catálogo próprio (`public/data/jogos.json`) guarda os 17 jogos brasileiros com título, capa, gêneros, nota e o código de cada jogo na Steam (`steamAppId`). A rota `/api/jogos` roda no servidor do Next.js, busca na Steam a descrição e o preço em reais e devolve a lista completa à página. A rota existe porque o navegador não pode consultar a Steam diretamente (bloqueio de CORS).

## Cores (Tailwind)

`bg-fundo` (#131314), `bg-painel` (#1f2225), `text-texto` (#babbbb), `text-roxo` / `bg-roxo` (#c228ff), `text-verde` (#59ff00), `text-erro` (#ff6b81). Estão definidas em `src/app/globals.css`.

## Equipe

- Arthur Danta Gonzales Felix – RM 576865
- Daniela Peres Marques Silveira – RM 575882
- Fabien Jean Benjamin Grolleau Lucena – RM 576715
- Pedro de Azevedo Melo Goncalves – RM 576401
- Vitor de Oliveira Rosas – RM 576045
