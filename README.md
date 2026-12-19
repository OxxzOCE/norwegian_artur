# Norsk · Artur
Site de aprendizado de norueguês (bokmål), de A1 a B2. Interface em norueguês.

## Testar no computador
Os dados são carregados com `fetch`, então não abra o index.html com duplo clique. Na pasta do projeto rode:
`python -m http.server 8000` e abra http://localhost:8000

## Estrutura
- `index.html`: casca da página
- `css/style.css`: tema verde, prata e branco
- `js/`: `core.js` (utilitários e progresso), `audio.js` (voz), `views/` (telas), `app.js` (rotas)
- `data/`: `vocab.json`, `pronunciation.json` e `legacy/` (conteúdo do site original, para as próximas partes)
