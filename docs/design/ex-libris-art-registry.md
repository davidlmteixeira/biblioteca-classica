> **Status Atualizado (`31/12/2026`):** todas as **35 artes exclusivas** (5 `bg-tall.webp` já no GitHub na `Pág. 0` + 30 novas `Pág. 1–6`) estão concluídas, auditadas (**`30/30 OK`** em luminância Topo/Miolo/Rodapé) e empacotadas em **`ex-libris-world-packs-p1-a-p6-gold.zip`** (`3.778,6 KiB` / `3,69 MiB`, **`WebP quality=96, method=6`**). Consulte o inventário completo em [`../EX-LIBRIS-DOCUMENTACAO-MESTRE.md`](../EX-LIBRIS-DOCUMENTACAO-MESTRE.md).

# Ex Libris — Catálogo & Arquitetura de Pacotes de Mundo (`Art Bible v2.0`)

> **Decisão de Produto (30/12/2026):** Cada mundo do **Ex Libris** é um **pacote completo e exclusivo (`World Pack`)** — com **fundos, ícones SVG, guardião e medalhões próprios**. Nada é repetido entre mundos, e a arquitetura é **plug-and-play**: lançar um novo mundo futuro (ex.: *Alexandria*, *Mitologia*, *Japão Antigo* para o *Ex Libris Pro*) exige apenas adicionar **1 pasta nova** em `assets/worlds/<id>/`.

---

## 1. Estrutura Plug-and-Play (`art_vault/worlds/` ↔ `assets/worlds/`)

```text
assets/worlds/
├── tolkien/                 # Mundo 1 — Terra-média (ID interno: tolkien)
│   ├── manifest.json        # Nome, paleta, fontes, citações, acesso (Free / Pro)
│   ├── bg-tall.webp         # 9:16 capa/mobile (ART-TOL-BG-01 ✅)
│   ├── bg-wide.webp         # 21:9 desktop
│   ├── guardian.webp        # Guardião exclusivo (512×512)
│   ├── icons.svg            # Ícones SVG próprios deste mundo (traço 1.75px)
│   └── badges/              # Medalhões no estilo/metal deste mundo
├── lewis/                   # Mundo 2 — Nárnia (ID interno: lewis)
├── potter/                  # Mundo 3 — Hogwarts (ID interno: potter)
├── classic/                 # Mundo 4 — Clássico (ID interno: classic)
├── noir/                    # Mundo 5 — São Petersburgo (ID interno: noir)
└── <novo-mundo>/            # Escalável p/ dezenas de mundos futuros!
```

---

## 2. Protocolo de Segurança de Estilo (`Style Lock`)

- **Unidade geral (marca Ex Libris):** todos os mundos compartilham a mesma **qualidade de pintura editorial** (*óleo e guache sobre tela de linho envelhecido*, *chiaroscuro*, **centro escuro/calmo para leitura**, zero texto/neon/emojis na UI final) usando **`ART-TOL-BG-01`** (`worlds/tolkien/bg-tall.webp` / `watermarked_img_5959043829826549232.jpg`) como referência base de técnica.
- **Exclusividade por mundo:** dentro dessa mesma técnica, **cada mundo tem sua própria assinatura visual** — paleta, arquitetura, flora/clima, motivo dos ícones SVG e metal dos medalhões.
  - **`tolkien` (Terra-média):** verde musgo, carvalhos antigos, pedra élfica, lanternas em ouro fosco.
  - **`lewis` (Nárnia):** azul gelo crepuscular, neve suave, pinheiros, lampião de ferro forjado dourado, prata fria.
  - **`potter` (Hogwarts):** bordô/âmbar, pedra gótica, velas flutuantes suaves, latão envelhecido e vidro antigo.
  - **`classic` (Clássico):** mármore quente, mogno, estantes altas, bustos/arcos neoclássicos, bronze e pergaminho.
  - **`noir` (São Petersburgo):** grafite/carvão, névoa de inverno, cúpulas distantes, luz quente de poste, estanho/prata fosca.
- **Dica comercial p/ Google Play & App Store:** ao publicar nas lojas, usar nomes evocativos e originais (sem marcas registradas de franquias) para evitar rejeição por direitos autorais.

---

## 3. Catálogo Mestre por Pacote

| ID | Mundo | Ativo | Proporção / Formato | Peso | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **`ART-TOL-BG-01`** | `tolkien` | `worlds/tolkien/bg-tall.webp` | `9:16` (`756×1344`) | `131 KB` | ✅ **Aprovada (Âncora)** |
| `ART-TOL-BG-02` | `tolkien` | `worlds/tolkien/bg-wide.webp` | `21:9` | ≤ 140 KB | ⬜ Pendente |
| `ART-TOL-GRD-01` | `tolkien` | `worlds/tolkien/guardian.webp` | `1:1` (`512×512`) | ≤ 45 KB | ⬜ Pendente |
| `ART-TOL-ICO-01` | `tolkien` | `worlds/tolkien/icons.svg` | SVG (`24×24`, `1.75px`) | ≤ 12 KB | ⬜ Pendente |
| **`ART-LEW-BG-01`** | `lewis` | `worlds/lewis/bg-tall.webp` | `9:16` (`756×1344`) | `79 KB` | ✅ **Aprovada** |
| **`ART-POT-BG-01`** | `potter` | `worlds/potter/bg-tall.webp` | `9:16` (`756×1344`) | `82 KB` | ✅ **Aprovada** |
| **`ART-CLS-BG-01`** | `classic` | `worlds/classic/bg-tall.webp` | `9:16` (`756×1344`) | `77 KB` | ✅ **Aprovada** |
| **`ART-NOI-BG-01`** | `noir` | `worlds/noir/bg-tall.webp` | `9:16` (`756×1344`) | `85 KB` | ✅ **Aprovada** |

---

## 4. Regra 9 — Fidelidade Literária às Obras Originais (`Lore-Accurate Rule`)

- **Nunca copiar a composição de outro mundo:** para manter os mundos **100% exclusivos**, só passamos outra imagem em `image_references` quando for uma **variação do mesmo mundo** (ex.: `bg-wide` de `tolkien` baseado em `bg-tall` de `tolkien`). Para **mundos diferentes**, usamos o **mesmo bloco textual de técnica** (óleo/guache sobre linho), mas com **composição e referências 100% tiradas do livro original**:
  - **`tolkien` (Tolkien):** carvalhos antigos, ruínas/arcos de pedra musgosa, trilha de lajes, montanhas nebulosas, lanternas quentes.
  - **`lewis` (C.S. Lewis — *O Leão, a Feiticeira e o Guarda-Roupa*):** *Ermo do Lampião* (`Lantern Waste`), pinheiros/abetos retos cobertos de neve virgem, lampião vitoriano solitário de ferro forjado, silêncio azul-gelo de inverno.
  - **`potter` (J.K. Rowling):** pedra gótica, escadarias ou claustro à noite, corujas/velas flutuantes sutis, vitrais âmbar, céu de estrelas.
  - **`classic` (Clássicos universais):** grande salão de biblioteca antiga em mogno, escadas deslizantes, estantes até o teto, bustos/globos, luz quente de abajur verde/latão.
  - **`noir` (Dostoiévski — *Noites Brancas* / *Crime e Castigo*):** pontes sobre o rio Neva em São Petersburgo, fachadas neoclássicas úmidas, névoa amarelada de postes a gás, paralelepípedos e crepúsculo cinza-dourado.

> **Roadmap de variação:** futuramente criar 2–3 opções de capa (`bg-tall-v2.webp`, `bg-tall-v3.webp`) por mundo para rodízio e backup visual.
