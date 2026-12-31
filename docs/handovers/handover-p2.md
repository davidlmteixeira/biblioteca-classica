# Handover Oficial — Página 2: Leitura (`handover-p2.md`)

**Status:** ✅ Protótipo aprovado no Canvas (31/12/2026)  
**Branch alvo no PC:** `v2-modular` (`main` `v88` permanece intacta)  
**Tag prevista após teste real:** `p2-aprovada`  
**Arquivos modulares alvo:** `css/pages/p2-leitura.css` · `js/pages/p2-leitura.js` · `#tabRead` em `index.html` / `js/core/app.js`

---

## 1. Mapa Anatômico Oficial (para copiar em `docs/MAPA-ANATOMICO-PAGINAS.md`)

| Nome oficial | Classe / ID | Função |
| :--- | :--- | :--- |
| Cabeçalho / Topo | `header` | Título `Leitura`, subtítulo `Ritual diário · 30 min` e ações `44px` (`Mundo`, `Fonte A/A+/A++`, `Tema Noite/Papel`). |
| Card Livro Ativo | `#bookSel` / `.active-wrap` | Seletor entre livros com status `Lendo`, capa em miniatura, barra `.bar`, previsão de dias, meta dinâmica (`#metaDaily`) e botões rápidos **`+5 p.`**, **`+10 p.`** e **`+25 p.`**. |
| Card Timer & Modo Foco | `.ring-wrap` / `.presets` / `.t-ctrls` | Anel circular SVG (`stroke-dashoffset`, 60fps), grade simétrica `3×2` (`15m`, `30m`, `1h`, `1h30`, `2h`, `Livre ↑`), **`Iniciar / Pausar`**, **`Zerar`** e **`Modo Foco`**. |
| Card Registrar Sessão & Nota | `.note-row` / `#inNote` | Campos `+ Págs.`, `Parei na pág.`, anotação rápida do caderno único e botão **`Salvar sessão no histórico`**. |
| Card Histórico de Leituras | `#histBox` / `.hist-acc` | Acordeões por livro com data, `+p.`, minutos, nota e botão excluir (`44px` com confirmação). |
| Overlay Modo Foco | `#focusOv` | Tela cheia minimalista com mundo, livro, relógio gigante, `Wake Lock API`, barra **`Trilha Clássica · Spotify`** e botões **`Sair / Pausar`**. |
| Barra Spotify | `.f-music` / `#fMusicLink` | Curadoria clássica automática por mundo com botão **`Abrir`** (`44px`, link direto ao Spotify sem peso no app). |
| Navegação Inferior | `#bnav` | 6 abas fixas com **`Leitura`** ativa (alto contraste nos modos Noite e Papel). |

---

## 2. Configurações e Regras Travadas

- **Zero emojis:** todos os ícones em SVG monoline (`stroke-width: 1.75px`).
- **Toque (`Regra 6`):** todos os botões interativos (`.ico-btn`, `.q-btn`, `.p-btn`, `.sec-btn`, `.del-btn`, `.f-music-btn`, `.bbtn`) com **`≥ 44×44px`**.
- **Compatibilidade Node v12:** zero optional chaining (`?.`) ou nullish coalescing (`??`).
- **Segurança (`esc()`):** título, autor e notas do caderno escapados antes de inserir em `innerHTML`.
- **Meta Diária Dinâmica (`#metaDaily`):** calculada a partir da soma de `mins` dos registros de hoje (`DAILY_GOAL = 30`); muda para destaque verde/dourado (`goal-ok`) ao bater a meta.
- **Validação em `logSession()`:** se `Parei na pág.` for menor ou igual à página atual, exibe aviso claro e impede salvar dado inválido.
- **Confirmação em `delLog()`:** impede exclusão acidental de registros com o polegar.
- **`Wake Lock API` no Modo Foco:** mantém a tela acesa durante a leitura (fallback silencioso se o navegador não suportar).
- **Trilha Clássica · Spotify por mundo:**
  - `tolkien` → *Sibelius & Vaughan Williams*
  - `lewis` → *Debussy & Tchaikovsky*
  - `potter` → *Dvořák & Saint-Saëns*
  - `classic` → *Bach & Chopin · Piano*
  - `noir` → *Rachmaninoff & Shostakovich*
  *(Nota: quando criar playlists próprias no Spotify, substituir os links de busca pelas URLs diretas das playlists.)*
- **Motion 60fps & Acessibilidade:** `@media (prefers-reduced-motion: reduce)` cobre `.card`, `.ring-fg`, `.bar i`, `.chev`, `#focusOv` e botões. Foco visível (`:focus-visible`) ativo nos modos **Noite** e **Papel**.

---

## 3. Protótipo de Referência (Canvas)

- Arquivo: `ex-libris-p2-leitura-prototipo.html` (`35,3 KB`)
- Verificações já aprovadas: `node --check: OK` · `NODE12_SAFE: True` · `EMOJIS: []` · `DEL_BTN_44: True`

---

## 4. Roteiro de Teste no PC (`localhost:8080` + Celular Wi-Fi)

Quando estiver no PC (`~/Projetos/biblioteca-classica`, branch **`v2-modular`**):
1. Garantir que a **Página 1 (`p1-aprovada`)** esteja fechada primeiro.
2. Criar `css/pages/p2-leitura.css` e `js/pages/p2-leitura.js` ligados ao `#tabRead` real (reaproveitando `st.books`, `save()`, `ExCloud.push()` e o seletor real de mundos).
3. Validar sintaxe: `node --check js/pages/p2-leitura.js` e `node --check js/core/app.js`.
4. Subir servidor local sem cache (`--bind 0.0.0.0`, porta `8080`) e abrir no celular (`http://<IP>:8080/?seed=1`).
5. **Checklist de aprovação final antes da tag `p2-aprovada`:**
   - [ ] Seletor de livro ativo troca capa, progresso e `Parei na pág.` corretamente.
   - [ ] Botões `+5 p.`, `+10 p.` e `+25 p.` atualizam barra e salvam no estado real.
   - [ ] Presets `15m`, `30m`, `1h`, `1h30`, `2h` e `Livre ↑` contam e zeram sem travar.
   - [ ] `Modo Foco` abre em tela cheia, mantém tela acesa (Wake Lock) e atualiza a trilha Spotify conforme o mundo.
   - [ ] `Salvar sessão no histórico` valida página atual, atualiza `Hoje: X/30 min` e grava no acordeão do livro.
   - [ ] Contraste perfeito nos modos **Noite** e **Papel** em `360px`–`430px`.
   - [ ] Zero erros no console e zero `404` no terminal.
6. Atualizar `docs/REGISTRO-PAGINAS-APROVADAS.md` e `docs/MAPA-ANATOMICO-PAGINAS.md`.
7. Executar `git commit` + **`git tag -a p2-aprovada`** + **`git push origin v2-modular --tags`**.
