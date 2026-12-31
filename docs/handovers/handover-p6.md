# Handover Oficial — Página 6: Nuvem & Conta (`handover-p6.md`)

**Status:** ✅ Protótipo aprovado no Canvas — 3/3 etapas concluídas (31/12/2026)  
**Branch alvo no PC:** `v2-modular` (`main` `v88` permanece intacta)  
**Tag prevista após teste real:** `p6-aprovada`  
**Arquivos modulares alvo:** `css/pages/p6-nuvem.css` · `js/pages/p6-nuvem.js` · seção equivalente em `index.html` / `js/core/app.js`

---

## 1. Mapa Anatômico Oficial (para copiar em `docs/MAPA-ANATOMICO-PAGINAS.md`)

| Nome oficial | Classe / ID | Função |
| :--- | :--- | :--- |
| Cabeçalho / Topo | `header` | Título `Nuvem`, subtítulo `Backup, plano & conta` e ações `44px` (`Mundo`, `Fonte A/A+/A++`, `Tema Noite/Papel`). |
| Sincronização Supabase | `.sync-row` / `#lastSync`, `#btnSync` | Status `Online`, contagem de `Livros`, `Sessões` e `Medalhas`, e botão **`Sincronizar agora`**. |
| Backup Local | `.btn-row` | Exportação real em **`.json`** (`Exportar JSON`) e botão **`Restaurar`**. |
| Preferências | `.pref-row` / `.sw` | Chaves `role="switch"` (`44px`): sincronização automática, lembrete diário (`30 min`) e reduzir animações. |
| Ex Libris Pro | `.pro-card` / `.plan-tabs`, `#proPrice` | Preparado para **RevenueCat**, alternância `Anual · Economize` / `Mensal` (`aria-selected`), benefícios e botão **`Assinar Ex Libris Pro`**. |
| Conta & Legal | `.acc-links` / `#btnOpenDel` | Links `44px` para **Termos de Uso**, **Política de Privacidade**, **`Sair da conta`** e **`Excluir minha conta`**. |
| Modal Exclusão de Conta | `#delAccBg` / `#delConfirmIn` | Modal (`role="dialog"`, `aria-hidden`) exigindo digitar **`EXCLUIR`** para liberar **`Confirmar exclusão definitiva`**, fechamento por `Escape` e retorno de foco. |
| Navegação Inferior | `#bnav` | 6 abas fixas com **`Nuvem`** ativa (alto contraste nos modos Noite e Papel). |

---

## 2. Configurações e Regras Travadas

- **Zero emojis:** todos os ícones em SVG monoline (`stroke-width: 1.75px`).
- **Toque (`Regra 6`):** todos os botões e chaves (`.ico-btn`, `.cta-gold`, `.sec-btn`, `.sw`, `.plan-btn`, `.link-row`, `.danger-btn`, `.danger-solid`, `.bbtn`) com **`≥ 44×44px`**.
- **Compatibilidade Node v12:** zero optional chaining (`?.`) ou nullish coalescing (`??`).
- **Segurança (`esc()`):** helper `esc()` global disponível.
- **Conformidade Google Play / App Store:** exclusão de conta dentro do app com confirmação explícita (`EXCLUIR`), Termos de Uso, Política de Privacidade e ponto pronto para RevenueCat.
- **Escala `A / A+ / A++` completa:** cobre `.sync-sub`, `.pref-t`, `.pref-d`, `.pro-list`, `.link-row` e `.m-box span`.
- **Acessibilidade:** `aria-selected` nas abas do plano, `role="switch"` + `aria-checked` nas preferências, foco automático em `#delConfirmIn` e retorno de foco (`lastDelBtn`) ao fechar `#delAccBg`.

---

## 3. Protótipo de Referência (Canvas)

- Arquivo: `ex-libris-p6-nuvem-prototipo.html` (`24,5 KB`)
- Verificações já aprovadas: `node --check: OK` · `NODE12_SAFE: True` · `EMOJIS: []` · `HAS_DEL_MODAL: True` · `HAS_FOCUS_RETURN: True`

---

## 4. Roteiro de Teste no PC (`localhost:8080` + Celular Wi-Fi)

Quando estiver no PC (`~/Projetos/biblioteca-classica`, branch **`v2-modular`**):
1. Garantir **Pág. 1–5 (`p1-aprovada` .. `p5-aprovada`)** fechadas primeiro.
2. Criar `css/pages/p6-nuvem.css` e `js/pages/p6-nuvem.js` ligados ao Supabase (`ExCloud.push()`, `Auth.signOut()`, rota de exclusão de conta) e futura integração RevenueCat.
3. Validar sintaxe: `node --check js/pages/p6-nuvem.js` e `node --check js/core/app.js`.
4. Subir servidor local sem cache (`--bind 0.0.0.0`, porta `8080`) e abrir no celular (`http://<IP>:8080/?seed=1`).
5. **Checklist antes da tag `p6-aprovada`:**
   - [ ] `Sincronizar agora` executa envio real ao Supabase e atualiza o horário.
   - [ ] `Exportar JSON` baixa o backup completo da estante real e `Restaurar` importa com validação.
   - [ ] Chaves de preferências persistem no `localStorage`.
   - [ ] Alternância `Anual / Mensal` no card **Ex Libris Pro** funciona com preços finais confirmados.
   - [ ] `Excluir minha conta` exige digitar `EXCLUIR`, executa exclusão segura e devolve foco ao cancelar.
   - [ ] Contraste limpo em **Noite** e **Papel** (`360px`–`430px`) com `A`, `A+` e `A++`.
   - [ ] Zero erros no console e zero `404` no terminal.
6. Atualizar `docs/REGISTRO-PAGINAS-APROVADAS.md` e `docs/MAPA-ANATOMICO-PAGINAS.md`.
7. Executar `git commit` + **`git tag -a p6-aprovada`** + **`git push origin v2-modular --tags`**.
