# Norsk · norwegian_artur

Espaço para aprender norueguês (bokmål) do zero em direção ao B2, com lições, histórias da mitologia e dos contos populares, exercícios, cartões de revisão e ferramentas. A interface é em português; só o conteúdo de estudo é em norueguês, sempre com tradução.

Feito com carinho de um fã da língua norueguesa para outros que amam esse idioma e essa cultura. 💚

## O que tem

| Aba | Conteúdo |
| --- | --- |
| Início | Trilha por nível, palavra do dia, pontos e dias seguidos |
| Lições | 5 unidades, 21 lições (A1 a B2), cada uma com explicação, vocabulário, frases com áudio e teste rápido |
| Histórias | 12 histórias, 3 por nível (A1, A2, B1, B2): tradução que liga e desliga, toque na palavra para ver tradução e pronúncia, ouvir frase a frase, fala lenta, salvar no caderno e mini-quiz |
| Exercícios | Lacunas, ditado, montar frases, pares e verbos |
| Revisão | Cartões com repetição espaçada (1, 2, 4, 8, 16 e 32 dias) |
| Palavras | Cerca de 300 palavras em categorias, busca, estrelas e "Meu caderno" |
| Mais | Pronúncia, Números/horas/datas, Sobre (backup, importar e apagar progresso) |

## Como publicar (GitHub Pages)

1. No repositório, clique em **Add file → Upload files** e envie o conteúdo desta pasta, substituindo os arquivos antigos (a pasta `data/` e a pasta `js/` também).
2. Em **Settings → Pages**, deixe a publicação pela branch `main`, pasta `/ (root)`.
3. Depois de publicar, abra o site e atualize a página sem cache (Ctrl+Shift+R, ou "Recarregar" nas configurações do navegador do celular).

## Como testar no computador

O site carrega arquivos JSON, então não abre com duplo clique. Dentro da pasta:

```
python -m http.server 8000
```

e abra http://localhost:8000.

## Estrutura

```
index.html
css/style.css
js/core.js        dados, rotas, progresso (localStorage, prefixo norsk.artur.)
js/audio.js       fala em norueguês (Web Speech, voz nb-NO)
js/app.js         navegação e carregamento dos dados
js/views/         telas: home, lessons, stories, exercises, review, words, tools, more, pronounce
data/             vocab, lessons, stories, common (glossário comum), pronunciation
data/legacy/      dados extraídos do site original, só como referência
```

## Como acrescentar conteúdo

- **História**: acrescente um objeto em `data/stories.json` com `id`, `title`, `lv` (A1 a B2), `tag`, `sum`, `src`, `s` (pares `[norueguês, português]`), `g` (glossário `palavra: [tradução, pronúncia]`) e `q` (perguntas `[pergunta, [opções, a certa primeiro], explicação]`). Palavras sem entrada em `g` são procuradas em `data/common.json` e no vocabulário.
- **Lição**: acrescente em `data/lessons.json` dentro de uma unidade (`lv` da unidade define o nível).
- **Palavras**: `data/vocab.json`.

## Sobre o áudio

A voz vem do aparelho de quem usa. Se o som sair com sotaque estranho, instale uma voz norueguesa (norsk bokmål) nas configurações de texto para fala do celular ou do computador. A página Pronúncia mostra se uma voz norueguesa foi encontrada.

## Fontes e direitos autorais

Todas as lições e histórias foram escritas do zero. As histórias são recontos curtos, em bokmål moderno, de mitos e contos de domínio público (Edda, Asbjørnsen e Moe, Ibsen). Gramáticas e livros didáticos foram usados só como referência de currículo e para conferir fatos, sem copiar trechos. O conteúdo foi escrito com ajuda de IA e pode conter erros; confirme com falantes nativos quando puder.
