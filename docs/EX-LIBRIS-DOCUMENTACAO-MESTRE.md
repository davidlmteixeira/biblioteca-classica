# Ex Libris (`biblioteca-classica`) — Documentação Mestre de Produto, Design System & Engenharia

> **Status do Projeto:** Pré-promoção para `v2-modular` (100% dos protótipos **Pág. 0–6** e **35 artes Gold** concluídos e validados)  
> **Versão do Documento:** `2.2` · **Última Revisão:** `31/12/2026`  
> **Classificação:** Documento vivo — Fonte Única de Verdade (Design, Engenharia, Assets, Governança & Release)

| Campo | Valor Oficial |
| :--- | :--- |
| **Produto** | **Ex Libris** (`biblioteca-classica`) — PWA de biblioteca física e clube de leitura |
| **Objetivo Comercial** | Publicação **Google Play** e **App Store** via **Capacitor + RevenueCat** (*Ex Libris Pro*) |
| **Repositório Git** | `https://github.com/davidlmteixeira/biblioteca-classica.git` |
| **Produção (`main`, intacta)** | `v88` (commit `cfcd40e`) — `https://davidlmteixeira.github.io/biblioteca-classica/` |
| **Desenvolvimento (`v2-modular`)** | `~/Projetos/biblioteca-classica` (tag ativa: **`p0-aprovada`**) |
| **Backend / BaaS** | Supabase (`biblioteca-classica`, ref `jtaayreapjtspghfhlco`) |
| **Edge Functions** | `exlibris-ai` (Banca IA / desafios) · `exlibris-join` (convites do clube) |

---

## Índice

1. [Visão Geral & Arquitetura](#1-visão-geral--arquitetura)
2. [Design System & Brand Book (Tokens Oficiais)](#2-design-system--brand-book-tokens-oficiais)
   - [2.1 Tipografia & Escala de Leitura](#21-tipografia--escala-de-leitura)
   - [2.2 Paleta Oficial — Modo Noite (5 Mundos)](#22-paleta-oficial--modo-noite-5-mundos)
   - [2.3 Paleta Oficial — Modo Papel (Claro)](#23-paleta-oficial--modo-papel-claro)
   - [2.4 Tokens Semânticos, Componentes & Movimento](#24-tokens-semânticos-componentes--movimento)
   - [2.5 Acessibilidade (WCAG) & Padrões de Toque](#25-acessibilidade-wcag--padrões-de-toque)
3. [Arquitetura de Páginas & Matriz de Handover](#3-arquitetura-de-páginas--matriz-de-handover)
   - [3.1 Painel Geral das 7 Páginas](#31-painel-geral-das-7-páginas)
   - [3.2 Especificação Resumida por Página (Pág. 0–6)](#32-especificação-resumida-por-página-pág-06)
4. [Catálogo Oficial de Assets & Artes Gold (35 Fundos)](#4-catálogo-oficial-de-assets--artes-gold-35-fundos)
   - [4.1 Hierarquia de Opacidade & Direção de Arte](#41-hierarquia-de-opacidade--direção-de-arte)
   - [4.2 Inventário Completo dos 30 Arquivos Pág. 1–6](#42-inventário-completo-dos-30-arquivos-pág-16)
   - [4.3 Auditoria de Luminância & Safe Zones (`30/30 OK`)](#43-auditoria-de-luminância--safe-zones-3030-ok)
5. [Padrões de Engenharia, Segurança & Remoções Travadas](#5-padrões-de-engenharia-segurança--remoções-travadas)
6. [Governança de Promoção (Paridade 100% Fiel Canvas → PC)](#6-governança-de-promoção-paridade-100-fiel-canvas--pc)
7. [Prontidão Comercial, Lojas & Política de Backup](#7-prontidão-comercial-lojas--política-de-backup)
8. [Changelog Vivo](#8-changelog-vivo)

---

## 1. Visão Geral & Arquitetura

O **Ex Libris** combina catálogo pessoal de livros físicos, cronômetro/diário de leitura, estatísticas de ritmo, progressão por níveis e medalheiro, clube social de leitura e sincronização em nuvem — tudo sob uma estética editorial clássica inspirada em edições colecionáveis.

- **Matriz de experiência:** **7 páginas** (`Pág. 0`–`Pág. 6`) × **5 mundos temáticos** (`tolkien`, `lewis`, `potter`, `classic`, `noir`) × **2 modos de leitura** (**Noite** e **Papel**).
- **Fluxo de dados:** `localStorage` para resposta instantânea offline + sincronização **Supabase** + **Edge Functions** (`exlibris-ai`, `exlibris-join`) + exportação manual `.json`.
- **Estrutura recomendada no repositório (`v2-modular`):**

```text
biblioteca-classica/
├── assets/
│   └── worlds/
│       └── <tolkien|lewis|potter|classic|noir>/
│           ├── bg-tall.webp           # Pág. 0 (já no GitHub em 460e031)
│           ├── bg-p1-estante.webp     # Pág. 1
│           ├── bg-p2-leitura.webp     # Pág. 2
│           ├── bg-p3-evolucao.webp    # Pág. 3
│           ├── bg-p4-niveis.webp      # Pág. 4
│           ├── bg-p5-clube.webp       # Pág. 5
│           └── bg-p6-nuvem.webp       # Pág. 6
└── docs/
    ├── EX-LIBRIS-DOCUMENTACAO-MESTRE.md
    ├── docs-etapas-paginas.md
    ├── handover-p2.md … handover-p6.md
    ├── MAPA-ANATOMICO-PAGINAS.md
    └── REGISTRO-PAGINAS-APROVADAS.md
```

---

## 2. Design System & Brand Book (Tokens Oficiais)

Todos os tokens abaixo foram extraídos diretamente dos protótipos HTML aprovados no Canvas (`p2`–`p6`) e constituem o contrato visual obrigatório na `v2-modular`.

### 2.1 Tipografia & Escala de Leitura

| Família | Pesos | Papel na Interface |
| :--- | :--- | :--- |
| **`Cinzel`** | `600`, `700` | Marca **Ex Libris**, títulos editoriais, nomes de níveis e cabeçalhos |
| **`EB Garamond`** | `400`, `600`, `400 italic` | Prosa literária, frases de abertura, notas e trechos de leitura |
| **`Inter`** | `400`, `600`, `700` | UI funcional, botões, filtros, KPIs, formulários e navegação |

- **Escala dinâmica (`html[data-fs]`):**
  - `A` (padrão): tamanho base da interface.
  - `A+` (`data-fs="lg"`): notas e histórico em `14.5px`.
  - `A++` (`data-fs="xl"`): notas e histórico em `16px`.

### 2.2 Paleta Oficial — Modo Noite (5 Mundos)

| Token CSS | Tolkien (Padrão) | Lewis | Potter | Classic | Noir |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--bg1` | `#151d14` | `#0e1620` | `#1d1015` | `#181a1d` | `#141518` |
| `--bg2` | `#233421` | `#1f344d` | `#361b23` | `#282c31` | `#24272f` |
| `--bg3` | `#0e140d` | `#091018` | `#12080c` | `#121316` | `#0c0d10` |
| `--card` | `rgba(21,29,20,.88)` | `rgba(16,25,36,.88)` | `rgba(30,19,23,.88)` | `rgba(30,33,36,.90)` | `rgba(24,26,30,.90)` |
| `--card2` | `rgba(14,20,13,.92)` | `rgba(11,18,27,.92)` | `rgba(20,12,15,.92)` | `rgba(20,22,25,.94)` | `rgba(16,17,21,.94)` |
| `--ink` | `#F3EAD8` | `#EEF4FB` | `#F7ECE6` | `#E6E4DF` | `#E9E7E2` |
| `--muted` | `#D4C8AE` | `#B8CBE0` | `#D9BFB5` | `#CFC3B2` | `#ADAAB0` |
| `--border` | `rgba(233,205,116,.24)` | `rgba(168,205,238,.26)` | `rgba(225,180,120,.26)` | `rgba(210,188,138,.24)` | `rgba(195,190,175,.24)` |
| `--gold` | `#FBDF7A` | `#CFE6FF` | `#F4CF7A` | `#E9CD74` | `#D9CBA8` |
| `--cta-a` | `#f0d47e` | `#e2efff` | `#f6cf7c` | `#ecd3a0` | `#e6dcc6` |
| `--cta-b` | `#b8923f` | `#8eb2d8` | `#bf8436` | `#a87f49` | `#9e9584` |
| `--cta-ink` | `#141712` | `#0c141f` | `#1a0f0a` | `#18120c` | `#121316` |
| `--cta-glow` | `rgba(233,205,116,.28)` | `rgba(168,205,238,.28)` | `rgba(244,196,104,.28)` | `rgba(220,185,120,.26)` | `rgba(217,203,168,.22)` |
| `--hdr` | `rgba(19,26,18,.95)` | `rgba(14,22,32,.95)` | `rgba(24,15,18,.95)` | `rgba(23,26,29,.95)` | `rgba(18,19,23,.95)` |
| `--nav` | `#131A12` | `#0E1620` | `#160C10` | `#141618` | `#101115` |

### 2.3 Paleta Oficial — Modo Papel (Claro)

| Token CSS | Valor | Função |
| :--- | :--- | :--- |
| `--bg1` / `--bg2` / `--bg3` | `#F4EDE0` / `#FAF5E9` / `#E9DFC9` | Fundo papel quente em camadas |
| `--card` / `--card2` | `rgba(255,251,242,.95)` / `rgba(244,236,218,.98)` | Cards de alto contraste (`box-shadow: 0 6px 20px rgba(35,29,21,.07)`) |
| `--ink` / `--muted` | `#231D15` / `#5E5242` | Tinta principal e secundária (WCAG) |
| `--border` / `--row-line` | `rgba(122,94,40,.24)` / `rgba(35,29,21,.10)` | Contornos e divisórias sutis |
| `--gold` / `--gold-mid` | `#6E4F0E` / `#8A6414` | Ouro escurecido para leitura em fundo claro |
| `--wine` / `--wine2` | `#2F5D48` / `#43785F` | Verde musgo de acento |
| `--hdr` / `--nav` | `rgba(246,240,226,.96)` / `#F3EBDA` | Cabeçalho fixo e barra inferior opacos |

### 2.4 Tokens Semânticos, Componentes & Movimento

| Categoria | Especificação |
| :--- | :--- |
| **Semânticos** | `--ok: #5bd39d` (sucesso/meta batida) · `--warn: #E8B86D` (alerta/`Quase: X%`) · `--danger: #F29B9B` (ações destrutivas) · `--locked: rgba(255,255,255,.16)` (bloqueado no Noite) |
| **Apoio estrutural** | `--gold-mid: #E9CD74` · `--wine: #3E6E58` · `--wine2: #5D8F78` · `--row-line: rgba(255,255,255,.09)` |
| **Iconografia** | SVG monoline (`stroke-width: 1.75px`), **zero emojis na UI final** |
| **Motion (Pág. 0)** | Rotação `7s` + crossfade `0.85s` + partículas `<canvas id="spFx">` 60fps |
| **Preferência de movimento** | Respeitar obrigatoriamente `@media (prefers-reduced-motion: reduce)` |

### 2.5 Acessibilidade (WCAG) & Padrões de Toque

- **Área mínima de toque:** `44×44px` em todos os botões, ícones, bolinhas de carrossel e abas; `48px` em cabeçalhos de acordeão.
- **Semântica ARIA:** `aria-selected`, `aria-pressed`, `aria-label` descritivo por item/dia, `role="switch"` em preferências.
- **Teclado & Foco:** fechamento de modais com `Escape` e **retorno de foco** ao elemento disparador (`lastMedalBtn`, `lastRepBtn`, `lastDelBtn`).
- **Legibilidade:** contraste validado nos modos **Noite** e **Papel** em todas as 7 páginas.

---

## 3. Arquitetura de Páginas & Matriz de Handover

### 3.1 Painel Geral das 7 Páginas

| Página | Nome | Status Canvas | Status PC (`v2-modular`) | Handover | Protótipo HTML Aprovado | Tag Git |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Pág. 0** | Capa & Login | ✅ Aprovada | ✅ No GitHub (`44a4092`) | Concluída | `ex-libris-p0-pc.zip` | **`p0-aprovada`** |
| **Pág. 1** | Estante | ✅ Aprovada | 🟡 Ação 4 pendente (`71af507`) | `docs-etapas-paginas.md` | Base `v2-modular` | Pendente `p1-aprovada` |
| **Pág. 2** | Leitura | ✅ Aprovada (`2/2`) | ⏳ Na fila | `handover-p2.md` (`5.327 B`) | `ex-libris-p2-leitura-prototipo.html` (`36.322 B`) | Pendente `p2-aprovada` |
| **Pág. 3** | Evolução | ✅ Aprovada (`2/2`) | ⏳ Na fila | `handover-p3.md` (`5.255 B`) | `ex-libris-p3-evolucao-prototipo.html` (`31.089 B`) | Pendente `p3-aprovada` |
| **Pág. 4** | Níveis & Medalheiro | ✅ Aprovada (`3/3`) | ⏳ Na fila | `handover-p4.md` (`4.927 B`) | `ex-libris-p4-niveis-prototipo.html` (`36.114 B`) | Pendente `p4-aprovada` |
| **Pág. 5** | Clube | ✅ Aprovada (`3/3`) | ⏳ Na fila | `handover-p5.md` (`4.439 B`) | `ex-libris-p5-clube-prototipo.html` (`27.051 B`) | Pendente `p5-aprovada` |
| **Pág. 6** | Nuvem & Conta | ✅ Aprovada (`3/3`) | ⏳ Na fila | `handover-p6.md` (`4.559 B`) | `ex-libris-p6-nuvem-prototipo.html` (`24.452 B`) | Pendente `p6-aprovada` |

### 3.2 Especificação Resumida por Página (Pág. 0–6)

- **Pág. 0 — Capa & Login (`p0-aprovada`):** 5 mundos com `bg-tall.webp` (`460e031`), rotação `7s`/crossfade `0.85s`, partículas 60fps, frase travada (`min-height: 72px`), swipe + bolinhas `44px`, OAuth Google/Apple, Termos/Privacidade, favicon sem `404`.
- **Pág. 1 — Estante (fechar Ação 4 + `p1-aprovada`):** `#btnSplashHome`, ícones SVG, modal `Escolher Mundo` com miniaturas reais, busca ao vivo `sQ.oninput`, 5 pílulas dinâmicas, grade `3+2`, acordeões `48px`, `?seed=1` (6 livros demo). *Pendente:* contraste da aba ativa no Papel, blur/opacidade `/94` nos acordeões no modo claro e placeholder curto `"Buscar título, autor ou ISBN…"`.
- **Pág. 2 — Leitura (`handover-p2.md`):** livro ativo, `+5/+10/+25 p.`, anel SVG (`stroke-dashoffset`), grade `3×2` (`15m–2h` + `Livre ↑`), histórico em acordeões, **Wake Lock API**, barra **`Trilha Clássica · Spotify`** por mundo (5 curadorias), meta dinâmica (`Hoje: X/30 min`), validação em `Parei na pág.` e exclusão com confirmação `44px`.
- **Pág. 3 — Evolução (`handover-p3.md`):** abas `7d / 30d / Ano`, 4 KPIs, Ofensiva + Escudo Semanal, Gráfico de Ritmo (`70%` área útil, valor acima da barra, selo `Meta batida`/`Abaixo da meta`), Evolução por Nível I–IV, subtítulo `2º semestre · 2026`, Retrospectiva 2026, `Copiar resumo`, `Escape`, `aria-selected`/`aria-pressed` e escala `A/A+/A++`.
- **Pág. 4 — Níveis & Medalheiro (`handover-p4.md`):** Painel de Nível Atual (`II → III`), Trilha I–IV em acordeões, **24 medalhas** em grade `3 colunas` com filtros combinados (status + categoria), mini-barra de progresso, destaque dourado **`Quase: X%`** (`≥70%`), **Banca IA** (`Aceitar desafio` / `Trocar` / `Desistir` pronto para `exlibris-ai`), contraste Papel e retorno de foco (`lastMedalBtn`).
- **Pág. 5 — Clube (`handover-p5.md`):** leitura conjunta, código de convite `EXL-4821` (`exlibris-join`), composer, feed com curtidas, **Denunciar** (modal com 4 motivos), **Bloquear** + barra **Desbloquear**, confirmação de 2 toques em **Excluir**, escala `A/A+/A++` e retorno de foco (`lastRepBtn`).
- **Pág. 6 — Nuvem & Conta (`handover-p6.md`):** status Supabase Sync, exportação real `.json`, preferências `role="switch"`, card **Ex Libris Pro** (Mensal / Anual, RevenueCat), Termos/Privacidade, Logout, modal **Excluir minha conta** exigindo digitar `EXCLUIR`, escala `A/A+/A++` e retorno de foco (`lastDelBtn`).

---

## 4. Catálogo Oficial de Assets & Artes Gold (35 Fundos)

### 4.1 Hierarquia de Opacidade & Direção de Arte

- **Regra de exclusividade:** 1 arte exclusiva por página × mundo (**5** em `bg-tall.webp` na Pág. 0 + **30** novas para Pág. 1–6 = **35 pinturas únicas**), sem repetir composição entre páginas ou mundos, preservando a paleta editorial da `Pág. 0`.
- **Padrão técnico de exportação:** **`756×1344`** (`9:16`), **`WebP quality=96, method=6`** (sem compressão agressiva).
- **Hierarquia de opacidade na interface:**
  - **Pág. 0:** `100%` protagonista (`bg-tall.webp`).
  - **Pág. 1:** presente e atmosférica atrás de cards translúcidos (véu mais opaco no modo Papel).
  - **Pág. 2 & Pág. 5:** suave e desfocada (`~15–20%`).
  - **Pág. 3, Pág. 4 & Pág. 6:** muito sutil (`~8–10%` com blur) ou gradiente limpo.

### 4.2 Inventário Completo dos 30 Arquivos Pág. 1–6

**Pacote mestre:** **`ex-libris-world-packs-p1-a-p6-gold.zip`** (**`3.778,6 KiB` / `3,69 MiB`**, 30 arquivos)  
**Pacotes por página:** `p1` (`956,7 KiB`) · `p2` (`814,0 KiB`) · `p3` (`357,9 KiB`) · `p4` (`595,1 KiB`) · `p5` (`738,5 KiB`) · `p6` (`316,5 KiB`)

| Arquivo (`assets/worlds/…`) | Classic | Lewis | Noir | Potter | Tolkien |
| :--- | ---: | ---: | ---: | ---: | ---: |
| `bg-p1-estante.webp` | `101,7 KiB` | `272,4 KiB` | `160,4 KiB`* | `204,9 KiB` | `216,2 KiB` |
| `bg-p2-leitura.webp` | `209,2 KiB`* | `113,3 KiB` | `140,7 KiB` | `83,0 KiB` | `266,8 KiB` |
| `bg-p3-evolucao.webp` | `101,8 KiB` | `76,5 KiB` | `55,3 KiB`* | `68,1 KiB` | `55,4 KiB` |
| `bg-p4-niveis.webp` | `142,4 KiB` | `82,3 KiB` | `129,4 KiB` | `116,6 KiB` | `123,3 KiB` |
| `bg-p5-clube.webp` | `65,8 KiB` | `141,1 KiB` | `154,2 KiB` | `135,0 KiB` | `241,4 KiB` |
| `bg-p6-nuvem.webp` | `55,9 KiB` | `45,8 KiB` | `66,2 KiB` | `105,3 KiB` | `42,4 KiB`* |

*\* Arquivos marcados com asterisco passaram por gradação tonal/vinheta corretiva na auditoria de `31/12/2026`.*

### 4.3 Auditoria de Luminância & Safe Zones (`30/30 OK`)

Todas as 30 artes foram testadas contra as 3 zonas reais da tela mobile (**Topo `0–14%`** cabeçalho, **Miolo `14–86%`** cards, **Rodapé `86–100%`** navegação inferior). Resultado final: **0/30 fora do padrão (`30/30 OK`)**.

| Arquivo Ajustado | Antes (Topo / Miolo / Rodapé / P98) | Depois (Topo / Miolo / Rodapé / P98) | Ação Aplicada |
| :--- | :--- | :--- | :--- |
| `noir/bg-p1-estante.webp` | `166,3 / 88,5 / 39,2 / 174,8` | `50,5 / 56,3 / 31,0 / 97,2` | Crepúsculo noturno suave no céu mantendo brilho dos lampiões |
| `classic/bg-p2-leitura.webp` | `59,7 / 79,3 / 48,0 / 179,4` | `50,2 / 66,9 / 40,2 / 122,5` | Controle de realces altos preservando feixe de luz e livros |
| `noir/bg-p3-evolucao.webp` | `96,9 / 62,9 / 32,2 / 103,0` | `71,9 / 59,8 / 32,2 / 82,8` | Vinheta sutil no topo sem tocar no reflexo dourado da água |
| `tolkien/bg-p6-nuvem.webp` | `26,6 / 53,3 / 109,8 / 128,1` | `26,6 / 51,6 / 71,9 / 82,3` | Ancoragem suave na base mantendo horizonte quente |

---

## 5. Padrões de Engenharia, Segurança & Remoções Travadas

- **Compatibilidade JavaScript:** **Node v12 safe** (proibido `?.` e `??`) + verificação obrigatória com `node --check` em todo `.js` alterado.
- **Segurança XSS:** sanitização obrigatória com `esc()` em todo conteúdo dinâmico/renderizado.
- **Ambiente Linux Mint:** comandos curtos (`< ~1.800` caracteres), sem `\` de continuação e sem pagers (`less`).
- **Remoções definitivas (não reintroduzir):**
  - `#btnZen` (botão olho)
  - `#btnMusic` / `js/world-audio.js` / `tolkien-hearth-loop.mp3`
  - `js/import-ilha.js`
  - Emojis na interface final (cabeçalho, estante, cards)
  - Texto `"sessão salva neste aparelho"`
  - Botão `Próximo mundo →`

---

## 6. Governança de Promoção (Paridade 100% Fiel Canvas → PC)

- **Zero perdas:** toda modificação, melhoria, ajuste visual/funcional, acessibilidade, tipografia, regra e exclusão aprovada no Canvas **deve subir idêntica para a branch `v2-modular`** — nada simplificado ou reescrito de cabeça.
- **3 fontes obrigatórias antes de iniciar qualquer página no PC:**
  1. `handover-pX.md` (especificação exata da página);
  2. `docs-etapas-paginas.md` (status e histórico de etapas);
  3. Protótipo HTML aprovado no Canvas (`ex-libris-pX-*-prototipo.html`).
- **Ritmo seguro:** promover **uma página por vez** e, dentro de cada página, **uma etapa por vez (`Etapa 1`, `Etapa 2`, `Etapa 3`…)**, informando quantas etapas faltam.
- **Critério de conclusão por página (`pX-aprovada`):**
  1. `node --check` limpo em todos os `.js` alterados;
  2. Teste real em `http://localhost:8080` e no celular via Wi-Fi (`--bind 0.0.0.0`, `Cache-Control: no-store`), seguindo **obrigatoriamente um checklist passo a passo de todas as funções da página** (fornecido antes do teste — cobrindo botões, formulários, filtros, modais, modos **Noite/Papel**, escala **`A/A+/A++`**, retorno de foco/`Escape`, persistência, erros de console e casos de borda — só avança com **100% aprovado sem erro**);
  3. Atualização de `docs/REGISTRO-PAGINAS-APROVADAS.md`, `docs/MAPA-ANATOMICO-PAGINAS.md` e deste documento;
  4. `git commit` + tag imutável **`pX-aprovada`** + `git push origin v2-modular --tags`.

---

## 7. Prontidão Comercial, Lojas & Política de Backup

- **Requisitos de Loja (Google Play & App Store):**
  - **Moderação UGC:** Denunciar (4 motivos) + Bloquear/Desbloquear na **Pág. 5**.
  - **Exclusão de conta:** modal exigindo digitar `EXCLUIR` na **Pág. 6**.
  - **Privacidade & Termos:** acessíveis na **Pág. 0** e **Pág. 6**.
  - **Monetização:** **Ex Libris Pro** (Mensal/Anual via RevenueCat) na **Pág. 6**.
  - **Custos previstos:** Google Play (`US$ 25` único, teste fechado 12 testadores / 14 dias) · Apple Developer (`US$ 99/ano`).
- **Segurança & Backup da Documentação:**
  - Subir toda a pasta `docs/` para `v2-modular` no GitHub (histórico completo por commit).
  - Como o repositório do GitHub Pages gratuito é **público**, manter **documentos confidenciais de negócio/preços** fora dele (Google Drive ou repositório privado separado).
  - **Nunca** versionar senhas, chaves privadas, tokens ou secrets de API.

---

## 7.1 Revisão Editorial & Nomenclatura Autoral (Padrão Loja / Marca Adulta)

Aprovada em `31/12/2026` para eliminar tom de gamificação infantil e **riscos de marca registrada** em lojas (**Google Play / App Store**), mantendo **100% das 35 artes** intactas:

| Termo Anterior | Novo Termo Oficial (Vitrine) | Motivo |
| :--- | :--- | :--- |
| `Ofensiva` | **Constância** (ou **Sequência**) | Tom literário adulto (evitar cara de Duolingo) |
| `Escudo Semanal` / `Escudo Sábio` | **Dia de pausa** / **Margem semanal** | Sobriedade editorial |
| `Medalhas` (`Ganhas / Faltam`) | **Distinções** ou **Selos** (`Conquistadas / Em andamento`) | Visual de carimbo gravado, não *badge* de jogo |
| `Primeira Chama`, `Quinzena de Ouro`, `Mestre Nível III`, `Guardião Nível IV` | Nomes sóbrios (ex.: *Ciclo de 3 Dias*, *Ciclo de 15 Dias*, *Dez Volumes*, *Obras Densas*) | Consistência com marca clássica |
| `"Parabéns! Livro concluído!"` | **`"Obra concluída — registrada na sua estante."`** | Tom sereno (sem dupla exclamação) |
| `Tolkien` *(vitrine)* | **Bosque Antigo** | Nome autoral original (ID interno pode permanecer `tolkien`) |
| `Lewis` *(vitrine)* | **Inverno & Lareira** | Nome autoral original (ID interno pode permanecer `lewis`) |
| `Potter` / `Hogwarts` *(vitrine)* | **Salão Escarlate** | Remove risco de marca registrada nas lojas |
| `Classic` *(vitrine)* | **Edição Clássica** | Clareza editorial em português |
| `Noir` *(vitrine)* | **Névoa Noturna** | Coerência com as 4 demais coleções |

---

## 8. Changelog Vivo

| Data | Versão | Resumo das Alterações Aprovadas |
| :--- | :--- | :--- |
| `31/12/2026` | `v2.2` | Aprovada **Revisão Editorial & Nomenclatura Autoral** (tom literário adulto em Pág. 2/3/4 e nomes autorais seguros para loja: Bosque Antigo, Inverno & Lareira, Salão Escarlate, Edição Clássica, Névoa Noturna). |
| `31/12/2026` | `v2.1` | Travada a regra obrigatória de **Checklist Passo a Passo de QA (`localhost:8080` + Wi-Fi)** cobrindo 100% das funções de cada página antes de liberar a tag `pX-aprovada`. |
| `31/12/2026` | `v2.0` | Reorganização completa em padrão de produto flagship: índice com âncoras, tabela de metadados, inventário individual dos 30 arquivos Gold (`3.778,6 KiB`), matriz de handover com bytes verificados, padrões de engenharia/acessibilidade, governança de paridade Canvas → PC e política de repositório público/backup. |
| `31/12/2026` | `v1.0` | Consolidação inicial com tokens exatos de `p2`–`p6` (5 mundos Noite + Papel), catálogo das 35 artes, auditoria `30/30 OK` (4 artes ajustadas em luminância/vinheta) e regra de paridade 100% fiel Canvas → PC. |

### Regra Futura — Capa do Hero `Lendo agora` (Pág. 1 · Estante)
- **Miniatura `.p1-hcov`:** futuramente deverá exibir a **imagem real da capa do livro** (`coverUrl` via ISBN/API ou foto enviada pelo usuário), com `object-fit: cover` ocupando 100% do retângulo.
- **Fallback:** a capa tipográfica atual fica restrita a obras sem imagem real cadastrada.
- **Registrado em:** 2026-12-31.

### Pág. 1 · Estante — Ajustes Aprovados (2026-12-31, em andamento)
- **Cabeçalho em 1 linha (`index.html` + `p1-estante.css?v=14`):** enxuto (~60px) com `Ex Libris` (abre Capa), Lua, Globo e `+`; `#btnFontSz` removido do topo (controle de fonte vai para Pág. 6 · Nuvem & Conta).
- **Tema claro no cabeçalho:** degradê translúcido (`.52 -> .34`, `blur(4px)`) + halo claro de contraste em `Ex Libris` (`#173828`).
- **Seletor de coleções (`worlds.css?v=105`):** miniaturas `.w-pick-btn` / `.w-thumb` (`44x44`) restauradas.
- **Busca limpa (`auto-enrich.js?v=89`):** botão `Completar (n)` e `setInterval` removidos; função `window.ExEnrichRun` mantida para Pág. 6.
- **Regra futura — Hero `Lendo agora` (`.p1-hcov`):** exibirá imagem real da capa do livro (`coverUrl` com `object-fit: cover`); capa tipográfica apenas como fallback.

### Regra Temporária — Tema Escuro (Noite) Apenas (2026-12-31)
- **Decisão:** desativar temporariamente o alternador de tema (`#btnThemeToggle` oculto) e manter o app travado em `.dark` (Noite) até finalizar e polir todas as páginas.
- **Preservação:** nenhum CSS do tema claro foi removido; reativação e revisão completa de contraste ficam para etapa futura.

### Pág. 1 · Estante — Busca Modal & Tela Limpa (2026-12-31)
- **Estante ultra limpa (`p1-estante.css?v=22`):** removidas a barra de abas (`Todos · Lendo · Quero ler · Lidos · Pausa`) e a faixa `2 de 6 concluídas · Toque em uma obra para editar`, além da barra fixa `#sQ`.
- **Modal de Busca Spotlight (`js/features/p1-search-modal.js?v=2`):** acionado pela lupa `#btnSearchTop` no cabeçalho (sem pulo de layout). Inclui filtros com contagem dentro do modal, ordenação por relevância (`Lendo` no topo sem busca), **limite inicial `LIMIT = 20` + botão `Mostrar mais`**, `×` nativo do Chrome oculto e abertura direta do editor ao tocar numa obra.

### Pág. 1 · Estante — Modal Editar Livro & Sub-modal Dados da Obra (2026-12-31)
- **Modal opaco (`p1-estante.css?v=23`):** `#modalBg` em `rgba(4,6,5,.82)` + `blur(10px)` e `#modalCard` em `rgba(14,19,14,.97)` (zero texto vazando por trás).
- **Layout limpo (`app.js?v=107`):** removidos capa no editor, `Buscar capa`/`Foto` (`modal-ui.js` removido do `index.html`), `Exemplar físico & empréstimo` (`physical-ui.js` removido do `index.html`) e botão `Analisar nível com IA` (`#aiB_eLv` desativado em `ai-level.js?v=89`).
- **Regra futura:** `Analisar nível com IA` deve rodar **automaticamente ao adicionar o livro**.
- **Sub-modal `Dados da obra`:** ícone de lápis abre modal dedicado com `Título`, `Autor`, `ISBN` (texto) e `URL da capa`, com botões `Voltar` e `Salvar dados`.
- **Exclusão segura:** botão `Excluir` com confirmação inline (`Confirmar?` por 4s, sem `confirm()` nativo).

### Regra Principal — Padrão Único de Modais (Todas as Páginas, 2026-12-31)
- **Posição/teclado:** `align-items: flex-start`, `padding: max(14px,env(safe-area-inset-top)) 12px 12px`, `max-height: calc(100dvh - 28px)` com `overflow-y: auto` (teclado Android não cobre o modal).
- **Visual:** backdrop `rgba(4,6,5,.82)` + `blur(10px)`; card `rgba(14,19,14,.97)`, `border-radius: 18px`, borda `1px solid rgba(233,205,116,.28)`.
- **Estrutura:** título `Cinzel`, um único `×` circular (sem `×` nativo duplicado), campos `44px / 15px / 12px`, rodapé `46px` (nada abaixo dele), confirmação inline `Confirmar?`, e sub-modal com `Voltar`.

### Pág. 1 · Estante — Modal Adicionar Livro Limpo (2026-12-31)
- **Barra de busca única:** `[Título ou ISBN…] [📷] [🔍]` (`44px`), `barcode-isbn.js` removido, `ISBN` unificado (campo `#mI` oculto; grava 10/13 dígitos da busca automaticamente).
- **Formulário limpo:** `Título *`, `Autor`, `Páginas`, `Status`, `Nível` (`Pág. atual` só quando `Status = Lendo`; `#aiB_mL` desativado; nível por IA será automático ao salvar).

### Regra Principal — Somente Modais (2026-12-31)
- **Proibido** usar `alert()`, `confirm()`, `prompt()` ou expansões empurrando a tela em qualquer página (**Pág. 1–6**).
- Toda interação secundária (busca, edição, confirmação, seleção, detalhes) deve usar **exclusivamente o Padrão Único de Modais** (apenas `toast` rápido para avisos curtos).

### Pág. 1 · Estante — Faixa Editorial Removida (`p1-estante.css?v=26`)
- Faixa `.p1-quote` (`EDIÇÃO CLÁSSICA` / citação) oculta para manter a Estante limpa: **Cabeçalho → Hero `Lendo agora` → Acordeões `I–IV`**.

### Pág. 1 · Estante — Botão Minha Biblioteca & Capa Exclusiva do Hero (2026-12-31)
- **Lista substituída por botão único (`app.js?v=113` + `p1-estante.css?v=27`):** `Minha biblioteca (n) ›` abaixo do Hero, abrindo `openLibraryModal()` no Padrão Único de Modais (sem teclado automático, filtros `Todos · I · II · III · IV`, `LIMIT = 20` + `Mostrar mais`).
- **Regra de capa:** na **Pág. 1**, a capa do livro aparece **exclusivamente** no card Hero `Lendo agora` (futuramente usando a imagem real `coverUrl`).
- **Pág. 1 (`ai-extras.js?v=89`):** botão `Sugerir próxima leitura (IA)` (`#aiNextBox`) removido para manter a Estante pura (**Cabeçalho → Hero `Lendo agora` → `Minha biblioteca (n)`**).

### Pág. 1 · Estante — Design Final Gold Apple (2026-12-31)
- **Cabeçalho simétrico (`index.html`):** `≡` + `EX LIBRIS` na esquerda | `🔍` · `🌐` · `+` na direita.
- **Rodapé `#mobileBottomNav` oculto (`p1-estante.css?v=28`):** swipe lateral mantido + **menu `≡` Gold Apple** (`openNavMenu`, `app.js?v=118`) com ícones finos, divisórias `rgba(233,205,116,.10)`, setinha `›` e `✓` dourado na página ativa.
- **Parte inferior limpa:** sem pontinhos nem texto extra (decisão: menu `≡` já orienta a navegação, deixando a arte Gold livre até a borda inferior).
- **Padrão Gold Apple de Listas:** aplicado no menu `PÁGINAS`, em **`Minha biblioteca`** (`toggleLibInline`, exceção inline expansível com `Todos · I–IV` e `LIMIT = 20`, destaque dourado suave em `Lendo`) e no **Modal de Busca** (`p1-search-modal.js?v=3`, abrindo `openBook` direto).
