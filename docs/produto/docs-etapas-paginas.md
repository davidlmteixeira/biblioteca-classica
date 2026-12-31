# Registro de Etapas — Ex Libris (`biblioteca-classica`)

**Branch de produção (intacta):** `main` (`v88`, commit `cfcd40e`)  
**Branch de desenvolvimento (PC):** `v2-modular` (`~/Projetos/biblioteca-classica`)  
**Protocolo ativo:** no celular, Canvas só como protótipo **em etapas numeradas** (uma etapa por vez) → ao aprovar, gerar `handover-pX.md` → no PC, aplicar na `v2-modular`, testar em `localhost:8080` + Wi-Fi no celular real, `node --check`, `git commit` e tag imutável `pX-aprovada`.

---

## Painel Geral das 7 Páginas

| Página | Nome | Status no Canvas | Status no PC (`v2-modular`) | Handover |
| :--- | :--- | :--- | :--- | :--- |
| **Pág. 0** | Capa & Login | Aprovada | ✅ No GitHub (`tag: p0-aprovada`, commit `44a4092`) | — (concluída) |
| **Pág. 1** | Estante | Aprovada | 🟡 Polimento final pendente (`71af507` + Ação 4 contraste) | Falta tag `p1-aprovada` |
| **Pág. 2** | Leitura | ✅ Aprovada (Etapa 2) | ⏳ Na fila | `handover-p2.md` |
| **Pág. 3** | Evolução | ✅ Aprovada (Etapa 2) | ⏳ Na fila | `handover-p3.md` |
| **Pág. 4** | Níveis & Medalheiro | ✅ Aprovada (**3/3 etapas**) | ⏳ Na fila | `handover-p4.md` |
| **Pág. 5** | Clube (+ Denunciar / Bloquear) | ✅ Aprovada (**3/3 etapas**) | ⏳ Na fila | `handover-p5.md` |
| **Pág. 6** | Nuvem & Conta (+ Excluir conta + Pro) | ✅ Aprovada (**3/3 etapas**) | ⏳ Na fila | `handover-p6.md` |

---

## Detalhamento por Página e Etapas

### Pág. 0 — Capa & Login (`✅ p0-aprovada`)
- [x] **Etapa única — Fechada no PC:** 5 mundos com `bg-tall.webp` (`460e031`), rotação `7s` + crossfade `0.85s`, partículas 60fps (`<canvas id="spFx">`), frase travada (`min-height: 72px`), swipe + bolinhas `44px`, OAuth Google/Apple, Termos/Privacidade e favicon sem `404`.
- [x] Tag `p0-aprovada` criada e enviada para `origin/v2-modular`.

### Pág. 1 — Estante (`🟡 falta fechar no PC`)
- [x] **Ação 1 (`71af507`):** removido `#btnZen`, adicionado `#btnSplashHome`, ícones SVG, alvos `44px`, miniaturas reais `bg-tall.webp` no modal `Escolher Mundo`.
- [x] **Ação 2 e 3 (local no PC):** busca ao vivo `sQ.oninput`, contagem dinâmica nas 5 pílulas, grade centrada `3+2` (`grid-cols-6`), acordeões `48px` com chevron SVG, `?seed=1` com 6 livros demo.
- [ ] **Ação 4 (pendente confirmação no PC):** contraste da aba ativa no modo Papel (`#mobileBottomNav`), opacidade `/94` + blur dos acordeões no modo claro, placeholder curto `"Buscar título, autor ou ISBN…"` ao lado de `Completar (6)`.
- [ ] Commit final + tag **`p1-aprovada`** + atualizar `docs/REGISTRO-PAGINAS-APROVADAS.md`.

### Pág. 2 — Leitura (`✅ Protótipo aprovado · handover-p2.md`)
- [x] **Etapa 1 — Estrutura:** livro ativo, `+5/+10/+25 p.`, anel SVG (`stroke-dashoffset`), grade `3×2` (`15m–2h` + `Livre ↑`), histórico em acordeões.
- [x] **Etapa 2 — Modo Foco & Polimento:** `Wake Lock API`, barra **`Trilha Clássica · Spotify`** por mundo (5 curadorias), meta dinâmica (`Hoje: X/30 min`), validação em `Parei na pág.`, confirmação de exclusão `44px`.
- [x] **Entrega:** `ex-libris-p2-leitura-prototipo.html` (`35,3 KB`) + **`handover-p2.md`**.
- [ ] **Próximo (no PC):** aplicar na `v2-modular` → testar `localhost:8080` + Wi-Fi → tag `p2-aprovada`.

### Pág. 3 — Evolução (`✅ Protótipo aprovado · handover-p3.md`)
- [x] **Etapa 1 — Estrutura:** abas `7d / 30d / Ano`, 4 KPIs, Ofensiva + Escudo Semanal, Gráfico de Ritmo com linha de meta, Evolução por Nível I–IV, modal Retrospectiva 2026.
- [x] **Etapa 2 — Acessibilidade & Polimento:** `aria-selected`, `aria-pressed`, `aria-label` por dia da semana, área útil `70%` no gráfico com valor acima da barra + selo `Meta batida`/`Abaixo da meta`, subtítulo honesto `2º semestre · 2026`, escala `A/A+/A++` completa, `esc()`, botão **`Copiar resumo`** e fechamento com `Escape`.
- [x] **Entrega:** `ex-libris-p3-evolucao-prototipo.html` (`31,1 KB`) + **`handover-p3.md`**.
- [ ] **Próximo (no PC):** aplicar na `v2-modular` → testar `localhost:8080` + Wi-Fi → tag `p3-aprovada`.

### Pág. 4 — Níveis & Medalheiro (`✅ Protótipo aprovado · handover-p4.md`)
- [x] **Etapa 1 — Estrutura & Dados:** cabeçalho, Painel de Nível Atual (`II → III`), Trilha de Níveis I–IV em acordeões, 24 medalhas em grade `3 colunas` com modal de detalhes, card inicial da Banca IA (`ex-libris-p4-niveis-prototipo.html`, `29,9 KB`).
- [x] **Etapa 2 — Medalheiro & Tipografia:** filtro por categoria (`Todas`, `Ritmo`, `Clássicos`, `Foco`, `Clube`) combinado com `Todas / Ganhas / Faltam`, contagem dinâmica, mini-barra de progresso nos cards em andamento, destaque dourado **`Quase: X%`** para medalhas `≥ 70%`, escala `A/A+/A++` completa (`33,2 KB`, `node --check` OK, Node v12 safe, zero emojis).
- [x] **Etapa 3 — Banca IA & Acessibilidade Final:** botão **`Aceitar desafio`** (salva desafio ativo no card com opção de trocar/desistir, pronto para ligar ao `exlibris-ai` no PC), ajuste fino de contraste no modo **Papel** para medalhas bloqueadas e retorno de foco ao fechar o modal.
- [x] **Entrega:** `ex-libris-p4-niveis-prototipo.html` (`36,1 KB`) + **`handover-p4.md`**.

### Pág. 5 — Clube (`✅ Protótipo aprovado · handover-p5.md`)
- [x] **Etapa 1:** estrutura do feed do clube, leituras conjuntas, convite de amigos (`exlibris-join`).
- [x] **Etapa 2:** moderação obrigatória para lojas (**Denunciar** e **Bloquear** conteúdo/usuário + `Desbloquear`).
- [x] **Etapa 3:** acessibilidade, contraste Noite/Papel, `A/A+/A++`, confirmação 2 toques em `Excluir`, retorno de foco e **`handover-p5.md`**.

### Pág. 6 — Nuvem & Conta (`✅ Protótipo aprovado · handover-p6.md`)
- [x] **Etapa 1:** status Supabase Sync, backup/exportação `.json` e preferências (`role="switch"`).
- [x] **Etapa 2:** assinatura **Ex Libris Pro** (Anual/Mensal, RevenueCat) + Termos/Privacidade + `Sair da conta`.
- [x] **Etapa 3:** exclusão de conta com confirmação `EXCLUIR`, escala `A/A+/A++`, retorno de foco e **`handover-p6.md`**.

---

## Regras Permanentes Travadas
- **Remoções definitivas:** `#btnZen` (olho), `#btnMusic` / `js/world-audio.js` / `tolkien-hearth-loop.mp3`, `js/import-ilha.js`, emojis no cabeçalho/estante/UI final, `"sessão salva neste aparelho"`, `Próximo mundo →`.
- **Qualidade técnica:** `node --check`, compatível com Node v12 (sem `?.` ou `??`), `esc()` obrigatório, alvos `≥ 44×44px`, SVG monoline `1.75px`, `@media (prefers-reduced-motion: reduce)`, contraste WCAG nos modos **Noite** e **Papel**.
- **Publicação futura:** Google Play (US$ 25 único, teste fechado 12 testadores / 14 dias) e Apple Developer (US$ 99/ano) via Capacitor + RevenueCat.

---

## Regra Oficial de Artes & Fundos (Travada em 31/12/2026)

- **Exclusividade total por página × mundo:** cada página (`Pág. 0` → `Pág. 6`) terá uma **arte diferente para cada um dos 5 mundos** (`tolkien`, `lewis`, `potter`, `classic`, `noir`), **sem repetir composição** entre páginas ou mundos, seguindo **o mesmo estilo editorial e paleta da arte aprovada na Pág. 0**.
- **Hierarquia híbrida de intensidade:**
  - **Pág. 0 (Capa & Login):** `100%` protagonista (`bg-tall.webp`, já aprovada em `460e031`).
  - **Pág. 1 (Estante):** presente e atmosférica por trás dos cards translúcidos (véu mais opaco no modo **Papel**).
  - **Pág. 2 (Leitura) e Pág. 5 (Clube):** suave e desfocada (`~15–20%` atrás do véu do tema).
  - **Pág. 3 (Evolução), Pág. 4 (Níveis & Medalheiro) e Pág. 6 (Nuvem & Conta):** muito sutil (`~8–10%` com blur) ou gradiente limpo, preservando contraste WCAG em gráficos, 24 medalhas e configurações.
- **Padrão de arquivos nos World Packs (carregamento sob demanda em `.webp` otimizado):**
  - `assets/worlds/<id>/bg-tall.webp` *(Pág. 0 — já aprovada)*
  - `assets/worlds/<id>/bg-p1-estante.webp`
  - `assets/worlds/<id>/bg-p2-leitura.webp`
  - `assets/worlds/<id>/bg-p3-evolucao.webp`
  - `assets/worlds/<id>/bg-p4-niveis.webp`
  - `assets/worlds/<id>/bg-p5-clube.webp`
  - `assets/worlds/<id>/bg-p6-nuvem.webp`

---

## Regra de Paridade 100% Fiel Canvas → PC (Travada em 31/12/2026)

- **Zero perdas:** toda modificação, melhoria, ajuste visual/funcional, acessibilidade, tipografia, regra travada e **exclusão** feita no Canvas **deve subir idêntica para o PC** (`v2-modular`) — nada pode ser simplificado, omitido ou reescrito de cabeça.
- **Fontes obrigatórias antes de iniciar cada página no PC:**
  1. `handover-pX.md` (documento de handover da página);
  2. `docs-etapas-paginas.md` (este registro com regras travadas e histórico);
  3. O arquivo do **protótipo HTML aprovado no Canvas** (`ex-libris-pX-*-prototipo.html`), conferindo item por item contra o código real do repositório.
- **Execução por página e por etapa:** subir **uma página por vez** e, dentro de cada página, **uma etapa por vez (`Etapa 1`, `Etapa 2`, `Etapa 3`...)**, informando quantas etapas faltam e validando cada etapa (`node --check` + `localhost:8080` + Wi-Fi no celular) antes de avançar para a próxima até fechar com commit + tag imutável **`pX-aprovada`**.
- **Pacote de artes Gold revisado (`30/30 OK`):** `ex-libris-world-packs-p1-a-p6-gold.zip` (`3,69 MiB`, `WebP quality=96, method=6`, 4 artes corrigidas em luminância/vinheta e validadas nas 3 zonas da tela: Topo, Miolo e Rodapé).
