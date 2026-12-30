# Mapa Anatômico Oficial das Páginas — Ex Libris

Guia permanente com o nome oficial, classe/ID e arquivo responsável por cada seção do app. Facilita manutenção, pedidos de ajuste e auditorias futuras.

## Página 0 — Capa & Login (`p0-aprovada`)
Arquivos: `index.html` · `css/pages/p0-splash.css` · `js/pages/p0-splash.js` · `assets/worlds/<id>/bg-tall.webp`

| Nome oficial | Classe / ID | Função |
| :--- | :--- | :--- |
| Fundo / Capa | `.sp-bg` / `#spBg-<id>` | Pintura 9:16 do mundo ativo (crossfade `0.85s` + zoom suave). |
| Vinheta | `.sp-vignette` | Degradê escuro que garante leitura dos textos. |
| Partículas | `#spFx` | Canvas 60fps com neve, chuva ou faíscas do mundo. |
| Pontos / Indicador | `.sp-dots` / `#spDots` | 5 pontos clicáveis (`44px` toque) para trocar o mundo. |
| Bloco Central / Hero | `.sp-mid` | Título (`EX LIBRIS`), Selo do Mundo (`#spWorld`), Citação (`#spQuote`, `min-height: 72px`) e Dica de gesto (`.sp-hint`). |
| Card de Login | `.sp-card` | Caixa de vidro com Boas-vindas (`#spLogged`), Formulário (`#spForm`), CTA (`.sp-cta`), OAuth Google/Apple e Links. |
| Rodapé legal | `.sp-legal` | Botões `Termos` e `Privacidade` (`#p0LegalBg`). |

## Página 1 — Estante (em promoção na `v2-modular`)
Arquivos previstos: `index.html` · `css/pages/p1-estante.css` · `js/pages/p1-estante.js`

| Nome oficial | Classe / ID | Função |
| :--- | :--- | :--- |
| Cabeçalho / Topo | `header` | Logo SVG, título `Ex Libris`, subtítulo `Estante Física & Clube` e ações (`Capa`, `Mundo`, `Fonte A`, `+ Livro`, `Tema Lua/Sol`). |
| Card Hero / Lendo agora | `.shelf-hero` | Capa em miniatura, progresso, barra `.bar` e botões `+10 p.` / `+25 p.`. |
| Faixa do Guardião | `.g-strip` | Nome do mundo ativo e frase literária. |
| Barra de Busca | `.search-wrap` / `#shQ` | Busca em tempo real por título/autor + limpar (`#shClr`). |
| Pílulas de Filtro | `#shPills` / `.shelf-pill` | `Todos`, `Lendo`, `Quero ler`, `Lidos`, `Pausa` com contagem. |
| Linha de Resumo | `.shelf-meta` | Total lido (`X de Y lidos`) + dica de edição. |
| Acordeões por Nível | `.lv` (Níveis I–IV) | Lista expansível com seta `.lv-chev` e linhas de livro `.bk-row`. |
| Modais da Estante | `Escolher Mundo` / `+ Livro` / `Editar Livro` | Troca visual de mundo, cadastro rápido e troca de status. |
| Navegação Inferior | `#bnav` | 6 abas fixas (`Estante`, `Leitura`, `Evolução`, `Níveis`, `Clube`, `Nuvem`). |

## Próximas páginas (preencher ao auditar)
- **Página 2 — Leitura:** pendente
- **Página 3 — Evolução:** pendente
- **Página 4 — Níveis & Medalheiro:** pendente
- **Página 5 — Clube:** pendente
- **Página 6 — Nuvem & Conta:** pendente
