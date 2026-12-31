> **DOCUMENTO HISTÓRICO (ARQUIVADO em `31/12/2026`):** este plano refere-se ao ciclo anterior de migração Canvas `v2`–`v52`. No fluxo atual (`v2-modular`), utilize os arquivos em [`../handovers/`](../handovers/) e o guia [`../EX-LIBRIS-DOCUMENTACAO-MESTRE.md`](../EX-LIBRIS-DOCUMENTACAO-MESTRE.md).

# Ex Libris (`biblioteca-classica`) — Plano Completo de Migração Canvas v52 → PC

Este documento é a referência oficial para subir **100% das alterações validadas no Canvas (v2 até v52)** para o repositório local no PC (`~/Projetos/biblioteca-classica`, branch `main`), garantindo **paridade total** sem perder nenhum detalhe visual, sonoro ou funcional.

---

## 1. Resumo Técnico (Origem vs. Destino)

| Item | Produção atual (PC) | Referência final (Canvas) |
| :--- | :--- | :--- |
| Versão / Commit | `v70` (`e525206`) | `v52` |
| Repositório | `~/Projetos/biblioteca-classica` (`main`) | `ex-libris-app-completo-preview.html` |
| URL publicada | `https://davidlmteixeira.github.io/biblioteca-classica/` | Preview interativo local |
| Backend | Supabase (`jtaayreapjtspghfhlco`) + `exlibris-ai` + `exlibris-join` | Mantido integralmente |
| Estrutura no HTML | Layout anterior | `3.381` linhas, `150` IDs únicos, `90` funções JS |
| Ativos embutidos | — | `5` murais HD `21:9`, `5` guardiões, `1` loop MP3 `72s` (`tolkien`) |

---

## 2. Protocolo Obrigatório de Segurança no PC

1. **Uma etapa pequena por turno**, sempre validada antes de avançar.
2. **Comandos curtos (`< ~1.800 chars`)**, sem quebra com `\` e sem pager (`less`).
3. **Compatibilidade Node v12**: não usar `?.` (optional chaining) nem `??` (nullish coalescing).
4. **Validação local encadeada com `&&`**: rodar `node --check`, checagens `grep`/asserts e `wc -l index.html sw.js` bloqueando `git commit` e `git push` em caso de falha.
5. **Regras de UX inegociáveis**:
   - Sem `alert()`, `confirm()` ou `prompt()` nativos (sempre usar modal visual).
   - Zero toasts de ligar/pausar música.
   - Acordeões `N1–N4` da *Estante* sempre **fechados por padrão** ao abrir ou voltar para a aba.
   - Música **não** dispara ao entrar nem ao clicar nas abas; inicia apenas no **Modo Contemplação (30s parado ou botão de olho)** e pausa ao voltar.
6. **Publicação final**: incrementar versão em `sw.js` e confirmar cache limpo no GitHub Pages.

---

## 3. Checklist Completo de Recursos (v2 → v52)

### Bloco A — Cabeçalho, Rodapé & Responsividade (`v30`, `v33`, `v45–v52`)
- [ ] `viewport-fit=cover`, `safe-area-inset-top/bottom/left/right`, `min-h-[100dvh]`, modais `max-h-[88dvh]`.
- [ ] Breakpoint **`lg:` (`1024px`)** para alternância entre cabeçalho/navegação mobile e desktop (corrige quebra em tablet `768px`).
- [ ] Cabeçalho em **2 linhas** no mobile/tablet (`Ex Libris` `whitespace-nowrap` na linha 1; botões de ação + `+ Livro` na linha 2); linha única no desktop.
- [ ] Botão **`#btnZen`** (ícone de olho) na barra de ações do cabeçalho ao lado de Música/Tema/Fonte/Claro-Escuro.
- [ ] `html { scrollbar-gutter: stable; }` e altura fixa nos botões do rodapé (`52px`) para zero deslocamento ao trocar de página.
- [ ] **`buildNavOnce()` + `updateNavActive()` in-place**: botões e SVGs do rodapé/topo criados **uma única vez por tema** (nunca recriados via `innerHTML` na troca de aba).
- [ ] **Indicador deslizante `#mobileNavSlider`** com barra dourada no topo, deslizando em **`1.0s cubic-bezier(.22, 1, .36, 1)`**.
- [ ] Camada GPU fixa (`translateZ(0)`) nos ícones (`svg`) e rótulos (`span`) do rodapé e `isolation: isolate` em `header`, `main` e `#mobileBottomNav` para **zero piscada**.

### Bloco B — Estante, Hero & Acordeões (`v23`, `v30–v32`)
- [ ] Hero *Lendo agora* alinhado em 2 linhas limpas + pílula de ofensiva/escudo (`🔥 Xd · 🛡️ 1`).
- [ ] Capas limpas (`coverTall`) sem rótulo redundante de nível dentro da capa (apenas Título + Autor).
- [ ] Níveis `N1–N4` em acordeões `<details>` **sempre fechados por padrão** ao carregar ou voltar para a aba *Estante* (abrem somente ao tocar ou pesquisar).
- [ ] Paginação inicial de `12` itens por nível + botão `Mostrar todos`.
- [ ] Chips de filtro com `flex-wrap`.

### Bloco C — Limpeza Editorial (`v29`)
- [ ] *Níveis* e *Nuvem* organizados em acordeões `<details>` recolhíveis.
- [ ] Zero funções mortas e zero IDs ausentes.

### Bloco D — Clube & Gamificação (`v2–v12`, `v28`)
- [ ] 6 abas principais: `Estante` · `Leitura` · `Evolução` · `Níveis` · `Clube` · `Nuvem`.
- [ ] Clube dedicado com 4 sub-abas: `Feed | Chat | Membros | Desafios`, Realtime e anti-spoiler (`.spoiler-blur`).
- [ ] Emblemas SVG grandes (`78px`), celebração de rank-up (`triggerRankUp`), modal visual de página atual.
- [ ] **Ofensiva + Escudo semanal** (`calcStreak`, `openShieldModal`).
- [ ] **Cards compartilháveis 720×1280 PNG** (`openShareCard`, download + `navigator.share`).
- [ ] **Trilha de Recompensas & Desbloqueáveis** em *Níveis*.
- [ ] **Onboarding em 3 passos** (`openOnboarding`).

### Bloco E — Leitura Avançada (`v24`, `v34`)
- [ ] Timer flexível (`15m · 30m · 1h · 1h30 · 2h · Livre ↑`, formato `HH:MM:SS`).
- [ ] **Modo Foco** (`toggleFocusMode` com `Screen Wake Lock API` + destaque visual `.focus-active`).
- [ ] Caderno de citações por livro.
- [ ] Meta diária dinâmica (`calcDynamicDailyGoal`), heatmap de 4 níveis.
- [ ] Ranking da Temporada, **Ex Libris Wrapped 2026** (`openWrapped`), push inteligente e skeleton sync.

### Bloco F — 5 Mundos, Tipografia Apple & Paletas (`v26`, `v27`, `v33`, `v43`)
- [ ] 5 mundos: `classic` (*Clássico*), `tolkien` (*Terra-média*), `lewis` (*Nárnia*), `potter` (*Hogwarts*), `noir` (*São Petersburgo*).
- [ ] Escala tipográfica calibrada padrão **Apple iOS / Apple Books** para *Terra-média* (`EB Garamond` peso `500`, base `17.5px/18px`, `Cinzel` equilibrado).
- [ ] Paletas semânticas completas (`--card-dark/2/3`, `--card-light/2/3`, `--ink-*`, `--muted-*`, `--border-*`, `--gold-hi/mid/lo`, `--nav-*`, `--hdr-*`) aplicadas inclusive em `#modalCard`.
- [ ] Cards translúcidos (`--card-dark` `0.76`) e scrim suave (`0.46 / 0.34 / 0.60`) permitindo admirar o mural por trás sem perder legibilidade.

### Bloco G — Guardiões & Trilha Sonora Exclusiva no Mural (`v24`, `v25`, `v35`, `v48–v52`)
- [ ] 5 medalhões 1:1 (`MASCOT_IMGS`) com `isolation: isolate` (correção de scroll), halo dourado e 4 vagalumes internos + citação de Tolkien.
- [ ] Trilha *Old Friends*-inspired (`winters_quiet_hearth`, 80 BPM, violão/flauta/oboé/violoncelo/trompa sem bateria) em loop contínuo de **72s** (`63.0s–135.0s`, chroma `0.9780`, crossfade circular de 3s, MP3 40kbps mono).
- [ ] Motor **Web Audio API** (`ensureWaCtx`, `loopStart`/`loopEnd` cortando padding do encoder MP3) + fallback `<audio>`.
- [ ] **Comportamento obrigatório da música**:
  - **Não** toca ao entrar pela capa nem ao clicar nas abas.
  - Desbloqueio silencioso (`_unlockAudioSilent`) no 1º toque / botão **Entrar** (usando `ensureWaCtx()` + buffer silencioso de 1 sample).
  - Inicia automaticamente **apenas no Modo Contemplação** (30s parado ou botão `#btnZen`) e pausa ao voltar para os cards.
  - Controle manual preservado no botão `#btnMusic` e slider de volume em *Nuvem → Áudio & Guardião*.

### Bloco H — 5 Murais Panorâmicos HD, Modo Contemplação & Partículas (`v36`, `v42–v52`)
- [ ] 5 murais panorâmicos `21:9` (`1493×640`, JPEG Q88 `4:4:4` com nitidez `UnsharpMask`):
  - `classic` — Biblioteca clássica (janelas matinais → estantes + esfera armilar → escrivaninha e lareira)
  - `tolkien` — Terra-média (porta redonda no Condado → estrada de carvalhos → cachoeiras e arcos de pedra)
  - `lewis` — Nárnia (lampião entre pinheiros nevados → ponte sobre rio congelado → castelo sob crepúsculo)
  - `potter` — Hogwarts (lareira e velas → salão gótico e vitrais → sacada sob céu estrelado)
  - `noir` — São Petersburgo (fachadas e lampiões → ponte sobre o canal → catedral dourada no crepúsculo)
- [ ] `TAB_PAN_X = { shelf: 0, read: 20, stats: 40, levels: 60, club: 80, cloud: 100 }`.
- [ ] **Modo Contemplação (`#btnZen` + 30s parado)**:
  - Oculta `header`, `main` e `#mobileBottomNav` em `1.35s`.
  - Inicia **tour panorâmico contínuo (`zenPanorama` 54s `0% → 100% → 0%`)** com leve zoom respirando.
  - Arrastar no modo contemplação pausa o tour para o usuário passear manualmente; tocar em qualquer ponto restaura o app.
  - Toggle `cIdleZenToggle` em *Nuvem → Áudio & Guardião*.
- [ ] **22 partículas GPU por tema** (`#worldAmbience` + `#splashAmbience`):
  - `classic`: poeira dourada nos raios de sol (`ambDust`).
  - `tolkien`: vagalumes dourados + cinzas quentes suaves (`ambRise` + `ambEmber`).
  - `lewis`: flocos de neve em duas profundidades/velocidades (`ambSnow` + `ambSnowSlow`).
  - `potter`: brasas e centelhas de velas subindo (`ambEmber`).
  - `noir`: garoa fina prateada diagonal (`ambRain`).
- [ ] Suporte completo a `prefers-reduced-motion` e toggle `cBgAnimToggle`.

### Bloco I — Capa Rotativa Estática & Pager Sincronizado (`v37–v52`)
- [ ] **Capa (`#splashCover`)**:
  - 5 tags `<img>` reais pré-decodificadas (`.splash-slide`, **sem movimento horizontal** para zero piscada).
  - Enquadramento fixo otimizado por tema: `classic 48% 42%`, `tolkien 42% 45%`, `lewis 50% 42%`, `potter 52% 42%`, `noir 54% 44%`.
  - Troca a cada `5.8s` com **cross-dissolve puro de `2.4s`** (base sempre `opacity: 1` em `z-index: 1`; nova camada entra em `z-index: 2`).
  - Legenda `#splashWorldLabel`, 5 pontos `#splashDots` e logo acompanhando o tema exibido.
  - Dissolve de saída suave (`1.55s`) + `appGlideIn` (`1.25s`) em `<main>`.
  - Reabertura pelo logo `#brandLogo` ou em *Nuvem → Ferramentas & Avançado → Abrir Tela de Capa*.
- [ ] **Pager horizontal interativo em tempo real**:
  - Arraste 1:1 com o dedo (`translate3d`), revelando a página vizinha gradualmente até `100%` de opacidade após a metade.
  - Travamento sub-pixel (`getBoundingClientRect()`) de `top`, `left` e `width` eliminando qualquer pulo ou ajuste de tamanho.
  - **Tempo único sincronizado em `1.0s cubic-bezier(.22, 1, .36, 1)`**: cards, mural panorâmico, indicador deslizante do rodapé e abas do topo começam e terminam **exatamente juntos** (`0.78s` ao cancelar arraste).
  - Resistência elástica suave nas pontas (*Estante* e *Nuvem*) e proteção contra conflito com `input`, `textarea`, `select`, modais e capa.

### Bloco J — Recursos Play Store / Android (`v34`)
- [ ] **Scanner ISBN** (`openIsbnScanner`, visor com laser animado) dentro de `+ Livro` e do Onboarding.
- [ ] **Captura de citação por foto / OCR** (`openOcrQuoteModal`) dentro de *Níveis → Citações salvas* → Card Stories.
- [ ] **Prévia do Widget Android** (`openWidgetPreview`) dentro de *Nuvem → Ferramentas & Avançado*.
- [ ] **Exportação CSV real** (`exportLibraryCsv`), **Backup JSON real** (`exportBackupJson`), **Simulador Offline** e vitrine **Ex Libris Pro** (`openProModal`).

---

## 4. Organização de Arquivos Recomendada no PC

No repositório `~/Projetos/biblioteca-classica`, extrair as mídias do Canvas para arquivos estáticos em cache (melhora drasticamente a velocidade no celular em relação a base64 inline):

```text
biblioteca-classica/
├── index.html
├── sw.js                         # Atualizar versão do cache + listar assets/
├── manifest.webmanifest
└── assets/
    ├── bgs/
    │   ├── classic-mural.jpg     # 1493×640, Q88 4:4:4
    │   ├── tolkien-mural.jpg
    │   ├── lewis-mural.jpg
    │   ├── potter-mural.jpg
    │   └── noir-mural.jpg
    ├── mascots/
    │   ├── classic.gif / .png
    │   ├── tolkien.gif / .png
    │   ├── lewis.gif / .png
    │   ├── potter.gif / .png
    │   └── noir.gif / .png
    └── audio/
        └── tolkien-hearth-loop.mp3  # Loop 72s (Old Friends-inspired)
```

---

## 5. Roteiro de Execução no PC (8 Etapas Pequenas)

1. **Etapa 1 — Conferência**: confirmar `git status`, commit base `e525206` (`v70`), backup local e versão do Node (`v12`).
2. **Etapa 2 — Assets estáticos**: salvar os 5 murais em `assets/bgs/`, os 5 guardiões em `assets/mascots/` e o loop `72s` em `assets/audio/`.
3. **Etapa 3 — Estrutura & Navegação**: aplicar cabeçalho em 2 linhas (`lg:`), rodapé fixo `52px` com `#mobileNavSlider`, `buildNavOnce`/`updateNavActive` e as 6 abas (com *Clube* dedicado).
4. **Etapa 4 — Estante, Leitura & Clube**: aplicar acordeões `N1–N4` fechados por padrão, capas limpas, timer flexível, Modo Foco, citações, meta dinâmica, heatmap 4 níveis, Onboarding, Ofensiva/Escudo, Stories PNG e Wrapped.
5. **Etapa 5 — 5 Mundos, Tipografia & Paletas**: aplicar CSS semântico completo, escala Apple/*EB Garamond* em *Terra-média*, cards translúcidos (`0.76`) e scrim suave.
6. **Etapa 6 — Murais, Partículas, Capa & Pager**: aplicar os 5 murais panorâmicos (`TAB_PAN_X`), capa rotativa estática em crossfade puro (`2.4s`), pager interativo sincronizado em `1.0s`, `#btnZen` + 30s idle com `zenPanorama` e as 22 partículas por tema.
7. **Etapa 7 — Áudio & Recursos Play Store**: ligar motor Web Audio API (`ensureWaCtx` + desbloqueio silencioso só tocando no Modo Contemplação), Scanner ISBN, OCR, Widget preview, CSV/JSON real e *Ex Libris Pro*.
8. **Etapa 8 — Service Worker & Testes Finais**: atualizar `sw.js`, rodar `node --check`, checagens de IDs/funções, `git diff --stat`, `git commit`, `git push` e validar no celular real.

---

## 6. Diferenças Esperadas: Canvas vs. App Real / Lojas

- **Melhor no app real (GitHub Pages / PWA)**: carregamento mais rápido e animações ainda mais lisas porque os murais e o MP3 saem do HTML principal e entram em cache separado no `sw.js`.
- **Requer atenção na migração nativa (Capacitor)**:
  - **Música aos 30s**: confirmar no navegador real do celular após o 1º toque em **Entrar**.
  - **Widget na tela inicial do Android e assinatura Pro**: são prévias interativas no Canvas/PWA e entram de forma nativa ao empacotar com **Capacitor** para Google Play e App Store.
- **Opcional futuro**: gerar loops instrumentais dedicados para os outros 4 mundos (`classic`, `lewis`, `potter`, `noir`).
