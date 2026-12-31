> **DOCUMENTO HISTÓRICO (ARQUIVADO em `31/12/2026`):** este blueprint inicial (`v1.0`) é mantido apenas para consulta da evolução do projeto. Para regras, tokens, progresso e promoção atuais na branch `v2-modular`, utilize [`../EX-LIBRIS-DOCUMENTACAO-MESTRE.md`](../EX-LIBRIS-DOCUMENTACAO-MESTRE.md) e os `handovers/`.

# Ex Libris — Blueprint Mestre de Engenharia & Publicação (v1.0)

> **Objetivo:** Transformar o **Ex Libris (`biblioteca-classica`)** de um PWA pessoal em um aplicativo **moderno, modular, estável e comercial**, pronto para venda e assinatura (**Ex Libris Pro**) na **Google Play** e na **Apple App Store** — com calma e rigor, página por página (horizonte de ~6 meses).

---

## 1. Base Atual (Produção `v88`)

- **Repositório:** `davidlmteixeira/biblioteca-classica` (`main`)
- **Produção PWA:** `https://davidlmteixeira.github.io/biblioteca-classica/`
- **Backend:** Supabase (`biblioteca-classica`, ref `jtaayreapjtspghfhlco`)
  - Edge Functions ativas: `exlibris-ai`, `exlibris-join`
  - Tabelas ativas: `club_profiles`, `club_posts`, `club_likes`, `club_comments`, `club_challenges`, `club_challenge_progress`
- **Decisões de design já travadas:**
  - Sem botão de música (`#btnMusic` e `world-audio.js` removidos).
  - Sem botão duplicado de Clube no cabeçalho.
  - Cabeçalho em **2 linhas no mobile**, rodapé com **6 abas** e indicador deslizante sincronizado (`0.55s linear`, interrompível).
  - Acordeões `N1–N4` da Estante fechados por padrão (abrem automaticamente na busca).
  - Modo Contemplação após **120s** ocioso.
  - 5 mundos visuais com murais HD 21:9 e mascotes: *Terra-média*, *Nárnia*, *Hogwarts*, *Clássico*, *São Petersburgo*.

---

## 2. Arquitetura Modular por Página (7 Páginas)

Para testar e evoluir **1 página por vez** sem quebrar o resto do app:

```text
biblioteca-classica/
├── index.html                  # Casca leve (header 2 linhas, bottom nav 6 abas, mount das páginas)
├── sw.js                       # Service Worker (cache-first p/ assets e shell offline)
├── assets/
│   ├── bgs/                    # 5 murais otimizados (WebP/JPEG)
│   └── mascots/                # 5 guardiões dos mundos
├── css/
│   ├── tokens.css              # Cores, fontes (Cinzel / EB Garamond / Inter), temas dos 5 mundos
│   ├── layout.css              # Header, nav, pager swipe, safe-area, modais
│   └── pages/                  # 1 CSS dedicado por página (splash, shelf, reading, stats, levels, club, account)
├── js/
│   ├── core/
│   │   ├── state.js            # Estado local + IndexedDB/localStorage seguro
│   │   ├── supabase.js         # Cliente Auth + sync + RLS
│   │   ├── router.js           # Navegação, swipe 0.55s e lazy render
│   │   └── ui.js               # Toast, modal, haptics, utilitários
│   └── pages/
│       ├── p0-splash-login.js  # Pág. 0 — Capa & Login
│       ├── p1-shelf.js         # Pág. 1 — Estante
│       ├── p2-reading.js       # Pág. 2 — Leitura & Timer Foco
│       ├── p3-stats.js         # Pág. 3 — Evolução & Wrapped
│       ├── p4-levels.js        # Pág. 4 — Níveis, Medalheiro & Banca IA
│       ├── p5-club.js          # Pág. 5 — Clube Social
│       └── p6-account.js       # Pág. 6 — Nuvem, Conta, Privacidade & Pro
└── docs/
    └── blueprint-v1.md         # Este documento vivo (atualizado a cada página aprovada)
```

---

## 3. Quadro de Aprovação Página por Página

| Página | Módulo | Status Canvas | Status PC | Foco da Revisão |
| :--- | :--- | :---: | :---: | :--- |
| **Pág. 0** | **Capa & Login** | ✅ **Aprovada (`Design Freeze`)** | `v88` (aguarda subida PC) | 5 murais exclusivos `9:16` + partículas + OAuth Google/Apple + legal + tokens de metal |
| **Pág. 1** | **Estante** | 🟡 Em revisão | `v88` | Hero *Lendo agora*, Guardião + frase, busca rápida, filtros, acordeões `N1–N4`, scanner ISBN |
| **Pág. 2** | **Leitura** | ⬜ Pendente | `v88` | Timer (`15m–2h` / `Livre ↑`), Modo Foco (Wake Lock), registro de páginas e notas/citações |
| **Pág. 3** | **Evolução** | ⬜ Pendente | `v88` | KPIs, Ofensiva + Escudo Semanal, gráficos limpos, Wrapped 2026 + cards `720×1280` |
| **Pág. 4** | **Níveis & Medalheiro** | 🟡 Prévia pronta | `v88` (4 medalhas) | 24 medalhas (5 categorias, até `Mítica`) + **Banca Filológica (`exlibris-ai`)** |
| **Pág. 5** | **Clube** | ⬜ Pendente | `v88` | Feed + Leitura conjunta, Chat com badge não lido, Membros com medalhas, Desafios + **Denunciar/Bloquear** |
| **Pág. 6** | **Nuvem & Conta** | ⬜ Pendente | `v88` | Sync Supabase, Backup JSON/CSV, Onboarding, Privacidade, **Excluir Conta**, **Ex Libris Pro** |

---

## 4. Especificação da Página 0 — Capa & Login (Em Revisão Agora)

- **Comportamento de Login (Supabase Auth):**
  - Login/cadastro feito **uma única vez**.
  - Sessão persistida no aparelho com *refresh token* automático.
  - Usuário recorrente vê apenas: *Bem-vindo de volta · `<nome>`*, botão dourado **Entrar na Estante** e link discreto **Entrar com outra conta**.
  - Primeiro acesso vê abas **Entrar / Criar conta**, campos `E-mail` e `Senha`, botão **Entrar na Estante** e opção **Explorar sem conta** (modo offline/visitante).
- **Critérios de qualidade (Checklist Pág. 0):**
  - [x] Os 5 murais reais carregam rápido (< 1s em 4G) com transição suave e vinheta de alto contraste.
  - [x] Card em vidro fosco com borda dourada fina e tipografia `Cinzel` + `EB Garamond` + `Inter`.
  - [x] Sem texto técnico (*"sessão salva neste aparelho"* removido).
  - [x] Respeita `safe-area` superior/inferior (notch e barra de gestos) e não corta o botão quando o teclado abre.
  - [x] Validação real de erro (e-mail inválido, senha curta, recuperação *"Esqueci minha senha"*).
  - [x] Botão discreto para voltar à capa/trocar mundo quando necessário.

---

## 5. Medalheiro Rigoroso (24 Medalhas) & Banca Filológica (`exlibris-ai`)

- **Categorias:**
  - **🕰️ Hábito (4):** *Alvorada Literária*, *Coruja de Biblioteca*, *Domingo de Café*, *Chama 7d*.
  - **🌍 Obras (4):** *Domador de Calhamaço*, *Volta ao Mundo*, *Viajante no Tempo*, *Polímata (N1–N4)*.
  - **🤝 Clube (4):** *Fundador*, *Guardião Anti-Spoiler*, *Parceiro de Leitura*, *Farol do Clube*.
  - **🗝️ Ritual (4):** *Escriba Marginalia*, *Andarilho de Mundos*, *Fênix de Pausa*, *Conquista Secreta*.
  - **✒️ Filologia (8 — Rigor Máximo):** *Lexicógrafo*, *Arcaísta Supremo* (`Mítica`), *Cirurgião da Sintaxe*, *Guardião da Norma* (`Mítica`), *Hermenêuta*, *Exegeta Implacável* (`Mítica`), *Artífice da Prosa*, *Pena de Ouro* (`Mítica`).
- **Protocolo anti-fraude da Banca IA (servidor):**
  1. Envio digitado no app (**cola `Ctrl+V` bloqueada**) e salvo em `public.badge_submissions`.
  2. **Rubrica eliminatória de 4 eixos** na Edge Function `exlibris-ai` — se **1 eixo** ficar abaixo do piso mínimo, reprova mesmo com média alta.
  3. **Prova cega de autoria (90s):** 1 pergunta surpresa sobre um argumento do próprio texto.
  4. **Quarentena (cooldown):** **7 dias** (`Lendária`) ou **14 dias** (`Mítica`) após reprovação.
  5. **Selo assinado no servidor:** gravado apenas pela Edge Function em `club_profiles.stats`.

---

## 6. Roadmap de 6 Meses até Google Play & App Store

### Fase 1 — Meses 1 e 2: Perfeição Visual & Modularização (Pág. 0 → Pág. 6)
- Revisar, lapidar e aprovar **cada uma das 7 páginas** no Canvas (mobile) e migrar uma a uma para o PC (`git commit` + `node --check`).
- Separar o código em `css/pages/` e `js/pages/` conforme a árvore da Seção 2.
- Rodar beta fechado com amigos no PWA para coletar bugs reais.

### Fase 2 — Mês 3: Rigor Filológico, Social & Obrigatórios das Lojas
- Subir tabela `badge_submissions` + endpoint de avaliação na `exlibris-ai`.
- Implementar **requisitos obrigatórios Apple/Google**:
  - Botão **Excluir minha conta** (apaga Auth + dados em cascata).
  - **Política de Privacidade** e **Termos de Uso** em URL pública.
  - **Denunciar conteúdo** e **Bloquear usuário** no Feed/Chat do Clube.
- Otimizar imagens para **WebP** e modo offline robusto.

### Fase 3 — Meses 4 e 5: Empacotamento Nativo (`Capacitor`) & Monetização (`RevenueCat`)
- Criar projeto **Capacitor** (Android + iOS) apontando para o build limpo do app.
- Integrar plugins nativos: `SplashScreen`, `StatusBar`, `Haptics`, `LocalNotifications` (ofensiva), `KeepAwake` (Modo Foco) e scanner ISBN com câmera nativa.
- Configurar **Ex Libris Pro** (ex.: Banca IA ilimitada, Wrapped avançado, temas extras, exportações e estatísticas profundas) via **RevenueCat** (Google Play Billing + Apple StoreKit).

### Fase 4 — Mês 6: Publicação Oficial nas Lojas
- **Google Play Console (taxa única US$ 25):** ficha da loja, prints em alta definição, classificação etária, formulário de segurança de dados e **teste fechado com 12 testadores por 14 dias**.
- **Apple Developer Program (US$ 99/ano):** build `.ipa` via nuvem (*Codemagic* ou *GitHub Actions macOS*), TestFlight e envio para revisão final da App Store.
- Monitoramento de crashes, feedback de usuários e ciclo de melhorias contínuas.

---

## 7. Regras de Ouro & Rigor Obrigatório (Todo o Projeto)

1. **Telas limpas sem perder função:** zero poluição visual, textos redundantes ou cards empilhados sem necessidade. Toda função real continua acessível, mas com hierarquia clara e respiro visual.
2. **Poda ativa de funções inúteis ou repetidas:** se qualquer botão, aba, aviso ou código for duplicado ou sem utilidade real, **remover** — e **sempre listar explicitamente para o usuário o que foi modificado e o que foi excluído**.
3. **Teste obrigatório a cada alteração de página:**
   - **No celular (Canvas):** testar visual, toque, contraste, `safe-area` e todos os estados (vazio, erro, carregando, preenchido) a cada mudança.
   - **No PC (Repositório):** rodar `node --check` em todos os arquivos JS + `sw.js`, verificar console sem erros e só então fazer `git commit` / `git push`.
   - **Registro no Blueprint:** atualizar o status da página neste documento somente após aprovação nos testes.
4. **Gate de promoção Canvas → PC:** nenhuma página sobe para o repositório no PC enquanto não estiver **100% testada e explicitamente aprovada** pelo usuário no Canvas.
5. **Padrão de engenharia no PC (rigor de grande empresa de tecnologia):**
   - **Responsabilidade única:** cada página em seu próprio arquivo JS/CSS, sem misturar lógica de negócio com DOM/estilo.
   - **Zero código morto:** nenhuma função, listener, import ou CSS órfão no repositório.
   - **Segurança & confiabilidade:** validação de entrada, tratamento explícito de erro, RLS/auth no servidor, zero segredos no front e `node --check` obrigatório antes de cada commit.
   - **Rastreabilidade:** 1 commit limpo e descritivo por página aprovada + atualização imediata deste Blueprint.
6. **Rigor técnico de design (múltiplas iterações até a perfeição):**
   - Revisar em cada página: **contraste e legibilidade**, **hierarquia tipográfica**, **escala de espaçamento (grid 4/8px)**, **alinhamento**, **área de toque mínima (44px)**, **`safe-area`**, **animações fluidas (60fps)** e **todos os estados visuais** (padrão, vazio, carregando, erro, sucesso, escuro/claro e os 5 mundos).
   - Corrigir e retestar **quantas rodadas forem necessárias** antes de considerar a página pronta.

---

## 8. Protocolo de Direção de Arte Exclusiva (Ex Libris Gold Art System — Regra 7)

> **Princípio:** Um app nível *Gold* nas lojas não mistura emojis de celular com fotos genéricas. Toda arte do **Ex Libris** deve parecer saída do estúdio de um único diretor de arte — coesa, editorial, atemporal e proprietária.

### 8.1 Assinatura Visual Única (Guia de Estilo)
- **Técnica:** pintura digital editorial inspirada em *óleo e guache sobre linho envelhecido*, iluminação chiaroscuro (vela/crepúsculo), textura sutil de papel algodão e filetes finos de ouro fosco (`#E9CD74`).
- **Composição:** terço central mais calmo/escuro para leitura impecável de texto e cards (`safe zone` de contraste ≥ 4,5:1).
- **Proibições:** zero texto embutido na arte, zero marca d'água, zero brilho neon/plástico, zero emojis do sistema na UI final (substituir 100% por ícones SVG monoline próprios, `stroke-width: 1.75px`).

### 8.2 Organização de Arquivos de Arte (`assets/art/`)
```text
assets/art/
├── backgrounds/        # 5 murais 21:9 (desktop) + 5 cortes 9:16 (capa/mobile) — WebP ≤ 140 KB
│   ├── exl-bg-tolkien-wide.webp
│   ├── exl-bg-tolkien-tall.webp
│   └── ... (lewis, potter, classic, noir)
├── guardians/          # 5 ilustrações de guardiões (1:1, 512×512 WebP ≤ 45 KB)
│   └── exl-grd-<mundo>.webp
├── badges/             # 24 medalhões exclusivos (1:1, fundo transparente PNG/WebP 256×256)
│   └── exl-bdg-<id>.webp
├── icons/              # Sistema SVG monoline unificado (24×24 viewBox, stroke 1.75px)
│   └── sprite.svg
└── store/              # Ícone do app (1024×1024), Feature Graphic (1024×500) e mockups das lojas
```

### 8.3 Checklist de Aprovação de Cada Arte (Gate de Qualidade)
- [x] **Coerência:** parece feita pelo mesmo artista das outras artes do app?
- [x] **Contraste:** o texto e os botões em cima dela continuam nítidos no claro e no escuro?
- [x] **Anatomia e detalhes:** zero falhas de mão, texto inventado ou distorção de borda?
- [x] **Performance:** convertida para **WebP** dentro do limite de peso (fundo ≤ 140 KB, guardião ≤ 45 KB)?
- [x] **Licença e identidade:** arte 100% exclusiva do Ex Libris, pronta para Google Play e App Store.

---

## 9. Protocolo de Motion & Transições de Alto Padrão (Regra 10)

> **Princípio:** Animações sutis, elegantes e intencionais inspiradas em **Apple Books, Linear, Stripe e apps premiados** — reforçam clareza e tato sem nunca atrasar ou cansar o usuário. **Somente `transform` e `opacity` (60fps na GPU)** + `@media (prefers-reduced-motion: reduce)` obrigatório.

- **Pág. 0 — Capa & Login:** *Ken Burns* ultra-sutil (`scale 1.04 → 1.0`), *cross-fade* dos 5 murais (`0.65s`), *fade + slide 4px* no título/citação e saída suave ao entrar na Estante.
- **Pág. 1 — Estante:** pressão tátil (`scale 0.98`) nos botões `+10 p.`/`+25 p.`, progresso animado na barra e abertura suave dos acordeões `N1–N4`.
- **Pág. 2 — Leitura & Foco:** entrada calma no *Modo Foco* (escurecimento gradual de distrações), pulso suave no cronômetro ativo e *haptics* ao iniciar/concluir.
- **Pág. 3 — Evolução:** *count-up* rápido nos KPIs, preenchimento suave da semana/escudo e transições estilo *stories* no **Wrapped 2026**.
- **Pág. 4 — Níveis & Medalheiro:** reflexo metálico discreto (*shimmer*) nas medalhas `Lendária`/`Mítica`, abertura *spring* no modal e revelação progressiva do veredito da **Banca IA**.
- **Pág. 5 — Clube:** transição deslizante entre `Feed | Chat | Membros | Desafios` e micro-feedback instantâneo em curtidas e mensagens novas.
- **Pág. 6 — Nuvem & Conta:** estado de sync (*pulso → ✓*) e transição limpa na vitrine **Ex Libris Pro**.

---

## 10. Visão Futura — Ex Libris Studio (`userThemeConfig` / Pro)

> **Princípio:** Estrutura travada (layout, botões oficiais Google/Apple, toque ≥44px, contraste WCAG). Superfície 100% personalizável por *Design Tokens* salvos no Supabase.

- **Já ativo na Pág. 0:** tokens sutis de metal por mundo (`--cta-a`, `--cta-b`, `--cta-ink`, `--sp-ring`) — ouro musgo (`tolkien`), prata-gelo (`lewis`), âmbar-latão (`potter`), bronze quente (`classic`) e champanhe/estanho (`noir`).
- **Expansão futura (`Ex Libris Studio`):** usuário personaliza Mundo/Pack, Metal/Cor de acento, Fonte de leitura, Intensidade de vidro, Partículas (`Ligado/Reduzido/Off`) e Ordem dos blocos da Estante — tudo dentro de faixas seguras pré-testadas.


## 11. Protocolo Oficial de Promoção & Paridade Final (Canvas → PC)

**Regra pétrea:** Nenhuma página avança para a próxima revisão no Canvas até que a página anterior aprovada esteja **100% promovida, visualmente idêntica e validada em `http://localhost:8080` na branch `v2-modular`**.

Checklist obrigatório por página (Pág. 0 → Pág. 6):
1. **Aprovação no Canvas (`Design Freeze`):** usuário aprova explicitamente (`"Pág. X aprovada"`).
2. **Extração Modular 1:1:** gerar pacote `.zip` com código exato do Canvas separado em `css/pages/pX-<nome>.css`, `js/pages/pX-<nome>.js`, fragmento HTML e artes em `assets/worlds/<id>/`.
3. **Instalação no PC (`v2-modular`):** nunca mexer na `main` diretamente. Aplicar o pacote na branch `v2-modular`.
4. **Validação Técnica:** `node --check` em todos os `.js` alterados (compatível com Node v12: sem `?.` ou `??`).
5. **Validação Visual em `http://localhost:8080`:** comparar lado a lado com o Canvas aprovado (tipografia, cores, botões, animações, responsividade e ausência de `404` / erros no console).
6. **Commit + Push:** 1 commit limpo na `v2-modular` (`feat(pX): ...`) e atualização da tabela de status neste Blueprint e na memória (`topics/ex_libris`).
7. **Liberação:** somente após os passos 1–6 marcados `[x]` é liberada a próxima página.

### Status de Paridade Canvas → PC
- **Pág. 0 — Capa & Login:** ✅ Aprovada no Canvas · 🟡 Pacote `ex-libris-p0-pc.zip` pronto para instalar e validar em `localhost:8080`
- **Pág. 1 — Estante:** ✅ Aprovada no Canvas · ⬜ Aguarda fechamento da Pág. 0 no PC para promoção 1:1
- **Pág. 2 — Leitura:** ⬜ Aguarda fechamento das Págs. 0 e 1 no PC
