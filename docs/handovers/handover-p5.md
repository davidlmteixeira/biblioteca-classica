# Handover Oficial — Página 5: Clube (`handover-p5.md`)

**Status:** ✅ Protótipo aprovado no Canvas — 3/3 etapas concluídas (31/12/2026)  
**Branch alvo no PC:** `v2-modular` (`main` `v88` permanece intacta)  
**Tag prevista após teste real:** `p5-aprovada`  
**Arquivos modulares alvo:** `css/pages/p5-clube.css` · `js/pages/p5-clube.js` · seção equivalente em `index.html` / `js/core/app.js`

---

## 1. Mapa Anatômico Oficial (para copiar em `docs/MAPA-ANATOMICO-PAGINAS.md`)

| Nome oficial | Classe / ID | Função |
| :--- | :--- | :--- |
| Cabeçalho / Topo | `header` | Título `Clube`, subtítulo `Leitura conjunta & notas` e ações `44px` (`Mundo`, `Fonte A/A+/A++`, `Tema Noite/Papel`). |
| Leitura Conjunta Atual | `.grp-row` / `.grp-cover` | Obra da semana, meta de capítulo e barra de progresso médio do clube. |
| Convidar Amigos | `.inv-box` / `.inv-code` | Código de convite (`EXL-4821` demo) com botão **`Copiar convite`** (pronto para `exlibris-join`). |
| Compartilhar Reflexão | `.comp-row` / `#inRef`, `#inTxt` | Campos de capítulo/página + nota curta do caderno + botão **`Publicar no clube`**. |
| Mural do Clube | `#feedBox` / `.post` | Feed com curtida (`aria-pressed`), **`Denunciar`**, **`Bloquear`** (ocultação imediata) e **`Excluir`** com confirmação em 2 toques (`Confirmar?`) para notas próprias. |
| Barra de Bloqueados | `#blockedBar` | Aparece automaticamente quando há usuários bloqueados, com botão **`Desbloquear`**. |
| Modal Denúncia | `#modBg` | Modal (`role="dialog"`, `aria-hidden`) com 4 motivos (`Spoiler sem aviso`, `Ofensa ou assédio`, `Spam ou propaganda`, `Outro motivo`), `Escape` e retorno de foco ao botão **`Denunciar`**. |
| Navegação Inferior | `#bnav` | 6 abas fixas com **`Clube`** ativa (alto contraste nos modos Noite e Papel). |

---

## 2. Configurações e Regras Travadas

- **Zero emojis:** todos os ícones em SVG monoline (`stroke-width: 1.75px`).
- **Toque (`Regra 6`):** todos os botões (`.ico-btn`, `.sec-btn`, `.cta-gold`, `.like-btn`, `.mod-btn`, `.unblock-btn`, `.r-opt`, `.bbtn`) com **`≥ 44×44px`**.
- **Compatibilidade Node v12:** zero optional chaining (`?.`) ou nullish coalescing (`??`).
- **Segurança (`esc()`):** helper `esc()` global aplicado em autor, referência, data e texto das reflexões.
- **Moderação obrigatória de loja (Google Play / App Store):** `Denunciar` e `Bloquear` disponíveis em toda publicação de terceiros, com desbloqueio reversível no rodapé.
- **Escala `A / A+ / A++` completa:** cobre `.post-tx`, `.grp-sub`, `.p-name`, `.p-meta`, `.inv-sub`, `.grp-meta`, `.comp-in`, `.mod-btn` e `.blocked-bar`.
- **Acessibilidade:** retorno de foco (`lastRepBtn`) ao fechar `#modBg`, fechamento por `Escape`, placeholders com contraste e `prefers-reduced-motion`.

---

## 3. Protótipo de Referência (Canvas)

- Arquivo: `ex-libris-p5-clube-prototipo.html` (`27,1 KB`)
- Verificações já aprovadas: `node --check: OK` · `NODE12_SAFE: True` · `EMOJIS: []` · `HAS_REPORT: True` · `HAS_BLOCK: True` · `HAS_CONFIRM_DEL: True` · `HAS_FOCUS_RETURN: True`

---

## 4. Roteiro de Teste no PC (`localhost:8080` + Celular Wi-Fi)

Quando estiver no PC (`~/Projetos/biblioteca-classica`, branch **`v2-modular`**):
1. Garantir **Pág. 1–4 (`p1-aprovada` .. `p4-aprovada`)** fechadas primeiro.
2. Criar `css/pages/p5-clube.css` e `js/pages/p5-clube.js` ligados ao Supabase e à Edge Function `exlibris-join` (persistindo denúncias e bloqueios).
3. Validar sintaxe: `node --check js/pages/p5-clube.js` e `node --check js/core/app.js`.
4. Subir servidor local sem cache (`--bind 0.0.0.0`, porta `8080`) e abrir no celular (`http://<IP>:8080/?seed=1`).
5. **Checklist antes da tag `p5-aprovada`:**
   - [ ] `Copiar convite` copia o link/código real de `exlibris-join`.
   - [ ] Publicar nota exige texto e entra no topo do mural com `Excluir` em 2 toques (`Confirmar?`).
   - [ ] `Denunciar` abre modal com 4 motivos, marca nota como `Denunciada` e devolve foco ao fechar.
   - [ ] `Bloquear` oculta imediatamente as notas da pessoa e `Desbloquear` restaura tudo.
   - [ ] Contraste limpo em **Noite** e **Papel** (`360px`–`430px`) com `A`, `A+` e `A++`.
   - [ ] Zero erros no console e zero `404` no terminal.
6. Atualizar `docs/REGISTRO-PAGINAS-APROVADAS.md` e `docs/MAPA-ANATOMICO-PAGINAS.md`.
7. Executar `git commit` + **`git tag -a p5-aprovada`** + **`git push origin v2-modular --tags`**.
