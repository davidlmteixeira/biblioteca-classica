# Handover Oficial — Página 4: Níveis & Medalheiro (`handover-p4.md`)

**Status:** ✅ Protótipo aprovado no Canvas — 3/3 etapas concluídas (31/12/2026)  
**Branch alvo no PC:** `v2-modular` (`main` `v88` permanece intacta)  
**Tag prevista após teste real:** `p4-aprovada`  
**Arquivos modulares alvo:** `css/pages/p4-niveis.css` · `js/pages/p4-niveis.js` · seção equivalente em `index.html` / `js/core/app.js`

---

## 1. Mapa Anatômico Oficial (para copiar em `docs/MAPA-ANATOMICO-PAGINAS.md`)

| Nome oficial | Classe / ID | Função |
| :--- | :--- | :--- |
| Cabeçalho / Topo | `header` | Título `Níveis`, subtítulo `Medalheiro & Banca IA` e ações `44px` (`Mundo`, `Fonte A/A+/A++`, `Tema Noite/Papel`). |
| Painel de Nível Atual | `#lvlHero` | Selo romano (`II`), título (`Leitor Constante`), barra de avanço `II → III` e resumo (`Obras lidas`, `Medalhas`, `%`). |
| Trilha de Níveis (I–IV) | `#tiersBox` / `.tier-acc` | Acordeões clicáveis (`48px`) com critério, barra de progresso e livros-chave de referência. |
| Medalheiro (24 medalhas) | `.filter-tabs`, `.cat-row`, `#medalGrid` | Filtros combinados por status (`Todas 24`, `Ganhas 6`, `Faltam 18`) e categoria (`Todas`, `Ritmo`, `Clássicos`, `Foco`, `Clube`), mini-barra de progresso e selo **`Quase: X%`** para medalhas `≥ 70%`. |
| Modal Detalhe da Medalha | `#medBg` / `#mmCloseBtn` | Modal (`role="dialog"`, `aria-hidden`) com ícone, status, categoria, critério, barra de progresso, fechamento por `Escape` e retorno de foco ao card de origem. |
| Banca IA · Desafio de Nível | `#bancaCard` / `#bancaOut` | Recomendação curada com **`Consultar Banca IA` → `Aceitar desafio` / `Outra opção`** e estado **`Desafio ativo`** (`Trocar desafio` / `Desistir`), pronto para integrar à Edge Function `exlibris-ai`. |
| Navegação Inferior | `#bnav` | 6 abas fixas com **`Níveis`** ativa (alto contraste nos modos Noite e Papel). |

---

## 2. Configurações e Regras Travadas

- **Zero emojis:** todos os ícones em SVG monoline (`stroke-width: 1.75px`).
- **Toque (`Regra 6`):** todos os botões interativos (`.ico-btn`, `.f-btn`, `.cat-btn`, `.m-card`, `.tier-sum`, `.cta-gold`, `.sec-btn`, `.bbtn`) com **`≥ 44×44px`**.
- **Compatibilidade Node v12:** zero optional chaining (`?.`) ou nullish coalescing (`??`).
- **Segurança (`esc()`):** helper `esc()` global aplicado antes de inserir títulos, categorias e descrições em `innerHTML`.
- **Escala de Fonte (`A / A+ / A++`):** aplicada em `.t-desc`, `.banca-tx`, `.banca-out span`, `.m-name`, `.m-cat`, `.hero-sub`, `.h-stat span`, `.tier-pill` e `.cat-btn`.
- **Contraste no modo Papel:** `.m-card.locked` em `opacity: .86`, `.m-ico` escurecido, `.tier-pill` com `#5A3F08` e borda `.near` nítida.
- **Acessibilidade:** `aria-selected` nas abas de status, `aria-pressed` nas categorias, foco automático em `#mmCloseBtn` ao abrir o modal e retorno de foco (`lastMedalBtn`) ao fechar.
- **Motion 60fps:** `@media (prefers-reduced-motion: reduce)` cobre `.card`, `.bar i`, `.chev`, `.m-card`, `.cta-gold`, `.med-modal`, `.ico-btn` e `.toast`.

---

## 3. Protótipo de Referência (Canvas)

- Arquivo: `ex-libris-p4-niveis-prototipo.html` (`36,1 KB`)
- Verificações já aprovadas: `node --check: OK` · `NODE12_SAFE: True` · `EMOJIS: []` · `MEDAL_COUNT: 24` · `HAS_ACCEPT: True` · `HAS_FOCUS_RETURN: True`

---

## 4. Roteiro de Teste no PC (`localhost:8080` + Celular Wi-Fi)

Quando estiver no PC (`~/Projetos/biblioteca-classica`, branch **`v2-modular`**):
1. Garantir que **Pág. 1 (`p1-aprovada`)**, **Pág. 2 (`p2-aprovada`)** e **Pág. 3 (`p3-aprovada`)** estejam fechadas primeiro.
2. Criar `css/pages/p4-niveis.css` e `js/pages/p4-niveis.js` ligando medalhas e níveis aos dados reais (`st.books`, sessões de leitura e Edge Function `exlibris-ai`).
3. Validar sintaxe: `node --check js/pages/p4-niveis.js` e `node --check js/core/app.js`.
4. Subir servidor local sem cache (`--bind 0.0.0.0`, porta `8080`) e abrir no celular (`http://<IP>:8080/?seed=1`).
5. **Checklist de aprovação final antes da tag `p4-aprovada`:**
   - [ ] Acordeões `I–IV` abrem/fecham com chevron suave e mostram obras reais por nível.
   - [ ] Filtros de status (`Todas/Ganhas/Faltam`) combinam corretamente com categorias (`Ritmo/Clássicos/Foco/Clube`).
   - [ ] Medalhas `≥ 70%` mostram destaque dourado e mini-barra de progresso.
   - [ ] Modal de medalha abre, fecha com `Escape` ou toque fora e devolve foco ao card.
   - [ ] Fluxo `Consultar Banca IA → Aceitar desafio → Trocar / Desistir` funciona sem erros.
   - [ ] Contraste limpo nos modos **Noite** e **Papel** em `360px`–`430px` com `A`, `A+` e `A++`.
   - [ ] Zero erros no console e zero `404` no terminal.
6. Atualizar `docs/REGISTRO-PAGINAS-APROVADAS.md` e `docs/MAPA-ANATOMICO-PAGINAS.md`.
7. Executar `git commit` + **`git tag -a p4-aprovada`** + **`git push origin v2-modular --tags`**.
