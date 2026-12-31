# Handover Oficial — Página 3: Evolução (`handover-p3.md`)

**Status:** ✅ Protótipo aprovado no Canvas — Etapa 2 (31/12/2026)  
**Branch alvo no PC:** `v2-modular` (`main` `v88` permanece intacta)  
**Tag prevista após teste real:** `p3-aprovada`  
**Arquivos modulares alvo:** `css/pages/p3-evolucao.css` · `js/pages/p3-evolucao.js` · `#tabStats` (ou seção equivalente) em `index.html` / `js/core/app.js`

---

## 1. Mapa Anatômico Oficial (para copiar em `docs/MAPA-ANATOMICO-PAGINAS.md`)

| Nome oficial | Classe / ID | Função |
| :--- | :--- | :--- |
| Cabeçalho / Topo | `header` | Título `Evolução`, subtítulo `Seu ritmo & constância` e ações `44px` (`Mundo`, `Fonte A/A+/A++`, `Tema Noite/Papel`). |
| Seletor de Período | `.period-tabs` / `.per-btn` | Abas `role="tablist"` (`7 dias`, `30 dias`, `Ano`) com `aria-selected` dinâmico e troca imediata dos dados. |
| Grade de KPIs | `.kpi-grid` / `#kPages`, `#kTime`, `#kBooks`, `#kRate` | 4 cartões (`Páginas lidas`, `Tempo de leitura`, `Livros concluídos`, `Ritmo médio`) com variação positiva (`--ok`) ou neutra (`.kpi-delta.neutral`). |
| Ofensiva & Escudo Semanal | `#streakNum`, `#streakSub`, `#weekRow`, `#shieldTx`, `#btnShield` | Sequência diária com recorde, 7 indicadores semanais (`role="list"`, `aria-label` por dia) e ativação do Escudo Semanal. |
| Gráfico de Ritmo | `#chartBox`, `#chartSub`, `#chartReadout` | Barras verticais responsivas em área útil `70%`, linha tracejada de meta (`Meta X p.`), valor visível acima da barra selecionada, `aria-pressed` e selo `Meta batida` / `Abaixo da meta`. |
| Evolução por Nível | `#lvBox`, `#lvTot` | Barras de progresso dos Níveis I–IV com contagem consolidada dinâmica (`X de Y obras`). |
| Retrospectiva 2026 | `.wrap-card` / `#wrapBg` | Card de destaque e modal anual (`role="dialog"`, `aria-hidden`) com 4 métricas, leitura mais rápida, **`Copiar resumo`** e fechamento por toque fora ou `Escape`. |
| Navegação Inferior | `#bnav` | 6 abas fixas com **`Evolução`** ativa (alto contraste nos modos Noite e Papel). |

---

## 2. Configurações e Regras Travadas

- **Zero emojis:** todos os ícones em SVG monoline (`stroke-width: 1.75px`).
- **Toque (`Regra 6`):** todos os botões interativos (`.ico-btn`, `.per-btn`, `.shield-btn`, `.bar-col`, `.cta-gold`, `.sec-btn`, `.bbtn`) com **`≥ 44×44px`**.
- **Compatibilidade Node v12:** zero optional chaining (`?.`) ou nullish coalescing (`??`).
- **Segurança (`esc()`):** helper `esc()` global aplicado antes de inserir rótulos e valores dinâmicos em `innerHTML`.
- **Escala de Fonte (`A / A+ / A++`):** aplicada de forma uniforme em `.kpi-lbl`, `.kpi-delta`, `.lv-lbl`, `.streak-sub`, `.shield-tx`, `.chart-readout` e `.bar-lbl`.
- **Acessibilidade:** `aria-selected` nas abas de período, `aria-pressed` nas barras do gráfico, `aria-label` nos dias da semana, `role="status" aria-live="polite"` no toast, fechamento do modal com `Escape` e `:focus-visible` visível nos modos **Noite** e **Papel**.
- **Motion 60fps:** `@media (prefers-reduced-motion: reduce)` cobre `.card`, `.bar-fill`, `.bar i`, `.wrap-modal`, `.ico-btn`, `.per-btn`, `.cta-gold`, `.toast` e `.bar-val`.
- **Transparência nos dados:** período `Ano` exibe explicitamente `2º semestre · 2026` enquanto consolidar 6 meses; ao ligar aos dados reais no PC, exibir os meses reais registrados do usuário.

---

## 3. Protótipo de Referência (Canvas)

- Arquivo: `ex-libris-p3-evolucao-prototipo.html` (`31,1 KB`)
- Verificações já aprovadas: `node --check: OK` · `NODE12_SAFE: True` · `EMOJIS: []` · `HAS_ESC: True` · `ARIA_SELECTED: True` · `ARIA_PRESSED: True` · `PREFERS_REDUCED_MOTION: True`

---

## 4. Roteiro de Teste no PC (`localhost:8080` + Celular Wi-Fi)

Quando estiver no PC (`~/Projetos/biblioteca-classica`, branch **`v2-modular`**):
1. Garantir que **Pág. 1 (`p1-aprovada`)** e **Pág. 2 (`p2-aprovada`)** estejam fechadas primeiro.
2. Criar `css/pages/p3-evolucao.css` e `js/pages/p3-evolucao.js` ligados ao histórico real de leitura (`st.books` e sessões salvas em `Pág. 2`).
3. Validar sintaxe: `node --check js/pages/p3-evolucao.js` e `node --check js/core/app.js`.
4. Subir servidor local sem cache (`--bind 0.0.0.0`, porta `8080`) e abrir no celular (`http://<IP>:8080/?seed=1`).
5. **Checklist de aprovação final antes da tag `p3-aprovada`:**
   - [ ] Troca entre `7 dias`, `30 dias` e `Ano` atualiza KPIs, subtítulo, meta e barras sem travar.
   - [ ] Toque em cada barra mostra o número acima da barra, `Meta batida`/`Abaixo da meta` e leitura em minutos.
   - [ ] `Usar escudo` protege o dia sem leitura, atualiza a ofensiva e desabilita o botão corretamente.
   - [ ] Barras `Evolução por Nível` refletem livros concluídos reais de `st.books`.
   - [ ] Modal `Retrospectiva 2026` abre, copia resumo (`Copiar resumo`) e fecha ao tocar fora ou pressionar `Escape`.
   - [ ] Contraste limpo nos modos **Noite** e **Papel** em `360px`–`430px` com `A`, `A+` e `A++`.
   - [ ] Zero erros no console e zero `404` no terminal.
6. Atualizar `docs/REGISTRO-PAGINAS-APROVADAS.md` e `docs/MAPA-ANATOMICO-PAGINAS.md`.
7. Executar `git commit` + **`git tag -a p3-aprovada`** + **`git push origin v2-modular --tags`**.
