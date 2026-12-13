# 📖 Grimório Oficial de Fusões — Breezy TCG

Site interativo no formato de livro ilustrado com todas as **38 cartas** e **39 receitas exclusivas de fusão** do jogo **Breezy TCG** (Fortnite UEFN).

## 📂 Estrutura do Projeto
```text
GrimorioWeb/
├── index.html          # Página principal
├── css/
│   └── style.css       # Visual de livro aberto, responsivo e modo PDF
├── js/
│   ├── data.js         # Catálogo das 38 cartas e 20 monstros de fusão
│   └── app.js          # Folhear páginas, busca, filtros e zoom
└── assets/
    └── cards/          # 38 cartas otimizadas em PNG 2:3 (400×600) transparente
```

## 🚀 Como publicar grátis no GitHub Pages
1. Crie um repositório público no GitHub (ex: `grimorio-jogo-de-carta`).
2. Suba o conteúdo desta pasta `GrimorioWeb/` para o repositório:
   ```bash
   cd GrimorioWeb
   git init
   git add .
   git commit -m "Grimorio oficial de fusoes"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/grimorio-jogo-de-carta.git
   git push -u origin main
   ```
3. No GitHub, vá em **Settings → Pages → Branch: `main` / `/ (root)` → Save**.
4. Em ~1 minuto seu livro estará no ar em `https://SEU_USUARIO.github.io/grimorio-jogo-de-carta/`!
