# Registro Oficial de Páginas Aprovadas — Ex Libris

Protocolo: cada página aprovada no celular real (`http://<IP>:8080`) recebe registro aqui + commit na branch `v2-modular` + tag Git imutável (`pX-aprovada`). A `main` (`v88`) só recebe quando o ciclo estiver pronto.

## Página 0 — Capa & Login (`p0-aprovada`)
- **Status:** Aprovada e validada no celular real (30/12/2026)
- **Branch / Tag:** `v2-modular` / `p0-aprovada`
- **Arquivos:**
  - `index.html` (`<div id="splash">`, fontes Cinzel/EB Garamond/Inter, favicon `icon-192.png`)
  - `css/pages/p0-splash.css` (`?v=94`)
  - `js/pages/p0-splash.js` (`?v=93`, Node v12 safe)
  - `assets/worlds/{tolkien,lewis,potter,classic,noir}/bg-tall.webp`
- **Configurações travadas:**
  - Variáveis `:root` + `[data-world]` com tokens metálicos por mundo (`--cta-a`, `--cta-b`, `--cta-ink`, `--sp-ring`)
  - Auto-troca a cada `7s` + crossfade `0.85s` nas capas
  - Entrada suave em cascata (`p0Rise`) + troca de texto `0.42s`
  - Citação travada (`min-height: 72px`) — card de login imóvel nos 5 mundos
  - Swipe + pontos `44px`, partículas 60fps, olho da senha, Google/Apple OAuth, Termos/Privacidade
- **Verificações:** `node --check OK` · Zero `404` · Testado no celular via Wi-Fi
