<div align="center">

# 🌱 EcoTech

> 🌐 Read this in [English](./README.en.md)

<a href="#-como-o-chat-responde"><img src="./assets/readme/banner-planeta.svg" width="640" alt="Banner animado do EcoTech: céu estrelado e a curva do planeta com atmosfera verde e ondas pulsando nos lugares, com as frases Tire dúvidas sobre o meio ambiente, Clique no globo e o Gemini responde, Feito por 9 pessoas · ADS UNINASSAU"/></a>

[![Stack](https://skillicons.dev/icons?i=html,css,js,vue,git,github)](#️-tecnologias-usadas)

[![Versão web](https://img.shields.io/badge/vers%C3%A3o%20web-online-1FA851?style=flat-square&logo=github&logoColor=white)](https://briandevbr.github.io/Ecotech/)
[![Status](https://img.shields.io/badge/status-em%20andamento-orange?style=flat-square)](#-como-o-chat-responde)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-yellow?style=flat-square)](./LICENSE)
[![ADS](https://img.shields.io/badge/ADS-2%C2%BA%20per%C3%ADodo-8B5CF6?style=flat-square)](#-duas-disciplinas-um-projeto)
[![Último commit](https://img.shields.io/github/last-commit/briandevbr/Ecotech?style=flat-square&label=%C3%BAltimo%20commit)](https://github.com/briandevbr/Ecotech/commits/main)

`Vue 3 via CDN · API Gemini · globo 3D · sem build · MIT`

**[🌐 Abrir a versão web](https://briandevbr.github.io/Ecotech/)** &nbsp;·&nbsp; **[📘 Repositório da disciplina](https://github.com/profclovesrocha/dev_ap_int)**

</div>

O **EcoTech** é uma plataforma de educação ambiental: um chatbot com a IA do Gemini responde dúvidas sobre meio ambiente em português simples, um globo 3D transforma lugares do planeta em perguntas e a página Natureza traz notícias ambientais dos 7 continentes. É um projeto acadêmico do 2º período de ADS, feito para atender duas disciplinas com uma entrega só. **Em andamento:** o chat, o globo e as três páginas já funcionam; o próximo passo é um servidor intermediário, para a chave do Gemini não ficar no navegador.

---

## 📑 Sumário

-   [🗂️ Estrutura do Projeto](#️-estrutura-do-projeto)
-   [🗂️ Estrutura do Projeto - tree](#️-estrutura-do-projeto---tree)
-   [🎓 Duas disciplinas, um projeto](#-duas-disciplinas-um-projeto)
-   [🙋 Persona: quem usa o EcoTech](#-persona-quem-usa-o-ecotech)
-   [🌍 Páginas e globo](#-páginas-e-globo)
-   [💬 Como o chat responde](#-como-o-chat-responde)
-   [🗞️ Notícias por continente](#️-notícias-por-continente)
-   [👥 Time EcoTech](#-time-ecotech)
-   [⚙️ Tecnologias usadas](#️-tecnologias-usadas)
-   [🚀 Como rodar](#-como-rodar)
-   [🤝 Contribuindo](#-contribuindo)
-   [📄 Licença](#-licença)

---

## 🗂️ Estrutura do Projeto

| Caminho                       | Descrição                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`                  | Página inicial: apresentação do projeto, dicas em "Como otimizar sua pergunta", o chat com 4 perguntas de exemplo, o globo 3D e os links para as páginas Natureza e Sobre                                                                                                                                                                                                                         |
| `style.css`                   | Estilos da página inicial no visual do Carlos: títulos em Bodoni Moda, verde `#4ade80` como destaque, mensagens do chat, sugestões, globo e duas colunas a partir de 768 px, com o globo fixo à direita                                                                                                                                                                                           |
| `assets/infopage.html`        | Página Natureza: galeria de 3 fotos (girafa, floresta e tundra) com animação de abertura, menu de atalhos e o explorador de continentes                                                                                                                                                                                                                                                           |
| `assets/infopage.css`         | Estilos e animações da página Natureza                                                                                                                                                                                                                                                                                                                                                            |
| `assets/sobre.html`           | Página Sobre: o que é o EcoTech e as motivações do projeto, com menu lateral no celular                                                                                                                                                                                                                                                                                                           |
| `assets/sobre.css`            | Estilos da página Sobre, que antes ficavam dentro do HTML: foto de floresta em preto e branco no topo e títulos em Playfair Display                                                                                                                                                                                                                                                               |
| `assets/js/app.js`            | Vue 3: guarda as mensagens, bloqueia o envio enquanto a IA pensa, oferece as 4 perguntas de exemplo e monta o globo quando a página termina de carregar                                                                                                                                                                                                                                           |
| `assets/js/ai.js`             | Conversa com a API Gemini: instrução do assistente, 3 modelos em sequência, 25 s de espera por modelo, histórico das 8 últimas mensagens, limpeza de Markdown e erros em português (ver [Como o chat responde](#-como-o-chat-responde))                                                                                                                                                           |
| `assets/js/globo.js`          | Globo 3D com [globe.gl](https://github.com/vasturiano/globe.gl): gira sozinho, para com o mouse em cima e tem 6 lugares clicáveis que mandam uma pergunta para o chat                                                                                                                                                                                                                             |
| `assets/js/infopage.js`       | Explorador de continentes (troca por botão, setas do teclado ou deslize no celular e acende o continente no mapa), menu de atalhos e animações da página Natureza                                                                                                                                                                                                                                 |
| `assets/js/config-exemplo.js` | Modelo do `config.js`, o arquivo com a chave do Gemini. O `config.js` de verdade fica só no computador de cada pessoa                                                                                                                                                                                                                                                                             |
| `assets/data/noticias.js`     | 21 notícias ambientais, 3 por continente (ver [Notícias por continente](#️-notícias-por-continente))                                                                                                                                                                                                                                                                                              |
| `assets/images/`              | Logo, as 3 fotos da página Natureza, o wireframe da página inicial e o `world-map.svg` usado no explorador                                                                                                                                                                                                                                                                                        |
| `assets/readme/`              | Imagens do README: o banner animado do cabeçalho em SVG, em português (`banner-planeta.svg`) e em inglês (`banner-planeta.en.svg`), com céu estrelado, a curva do planeta com atmosfera verde, ondas pulsando nos lugares e as três frases do projeto, animados só com CSS, sem biblioteca; e a persona com o mapa de empatia (`persona-julia.webp`, ver [Persona](#-persona-quem-usa-o-ecotech)) |
| `.gitignore`                  | Ignora o `config.js`, para a chave do Gemini nunca ir para o GitHub                                                                                                                                                                                                                                                                                                                               |
| `.prettierrc`                 | Padrão do [Prettier](https://prettier.io/): 4 espaços, aspas simples e linhas de até 100 caracteres                                                                                                                                                                                                                                                                                               |
| `LICENSE`                     | Texto da licença MIT do projeto                                                                                                                                                                                                                                                                                                                                                                   |
| `README.en.md`                | Esta documentação em inglês                                                                                                                                                                                                                                                                                                                                                                       |
| `README.md`                   | Esta documentação em português                                                                                                                                                                                                                                                                                                                                                                    |

---

## 🗂️ Estrutura do Projeto - tree

```
🗂️
├── 📁 assets
│  ├── 📁 data
│  │  └── 📈 noticias.js
│  ├── 📁 images
│  │  ├── 📁 logo
│  │  │  └── 🖼️ logo.png
│  │  ├── 📁 wireframes
│  │  │  └── 🖼️ homePage.jpg
│  │  ├── 🖼️ img1.jpg
│  │  ├── 🖼️ img2.jpg
│  │  ├── 🖼️ img3.jpg
│  │  └── 🖼️ world-map.svg
│  ├── 📁 js
│  │  ├── ⚙️ ai.js
│  │  ├── ⚙️ app.js
│  │  ├── ⚙️ config-exemplo.js
│  │  ├── ⚙️ globo.js
│  │  └── ⚙️ infopage.js
│  ├── 📁 readme
│  │  ├── 🖼️ banner-planeta.en.svg
│  │  ├── 🖼️ banner-planeta.svg
│  │  └── 🖼️ persona-julia.webp
│  ├── 🎨 infopage.css
│  ├── 🌐 infopage.html
│  ├── 🎨 sobre.css
│  └── 🌐 sobre.html
├── 🔧 .gitignore
├── 🔧 .prettierrc
├── 🌐 index.html
├── 🗒️ LICENSE
├── 🇺🇸 README.en.md
├── 🇧🇷 README.md
└── 🎨 style.css
```

---

## 🎓 Duas disciplinas, um projeto

O EcoTech atende duas disciplinas do 2º período de Análise e Desenvolvimento de Sistemas (ADS) da UNINASSAU Olinda com uma entrega só. Cada pedido dos professores tem um lugar certo no código:

| Disciplina                                                                                                 | Professor | O que pede                                               | Onde está no EcoTech                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------- | --------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desenvolvimento de Aplicações para Internet ([repositório](https://github.com/profclovesrocha/dev_ap_int)) | Cloves    | Uma aplicação web que consuma pelo menos uma API externa | `assets/js/ai.js` envia cada pergunta para a [API Gemini](https://ai.google.dev/gemini-api/docs) com `fetch` e mostra a resposta no chat                             |
| Front End Frameworks                                                                                       | Alamy     | Um site com ChatBot, feito com qualquer framework        | O chat da página inicial é feito com [Vue 3](https://vuejs.org/) em `assets/js/app.js`: mensagens reativas, botão travado enquanto a IA pensa e perguntas de exemplo |

<sub>O globo e as fontes também vêm da internet (por CDN), mas a API que o código consome e trata é a do Gemini.</sub>

---

## 🙋 Persona: quem usa o EcoTech

A persona do EcoTech é a **Júlia Martins**: 20 anos, estudante, de Olinda (PE). Ela se preocupa com o futuro do planeta e quer fazer escolhas mais sustentáveis, mas sente que ainda sabe pouco e se frustra com textos técnicos, longos ou difíceis de entender. O chat foi pensado para ela.

![Persona e mapa de empatia do EcoTech: Júlia Martins, 20 anos, estudante de Olinda (PE), com objetivo, necessidades, comportamento, frustração, o que pensa e sente, vê, ouve, fala e faz, dores, ganhos e como se conecta ao EcoTech](./assets/readme/persona-julia.webp)

<sub>Persona e mapa de empatia: o que a Júlia pensa e sente, vê, ouve, fala e faz, as dores, os ganhos e o caminho dela até o EcoTech.</sub>

**O caminho dela:** busca informações sobre meio ambiente → usa o EcoTech para tirar dúvidas e aprender → adota práticas sustentáveis e compartilha o que aprendeu.

**Do mapa de empatia para o código.** Cada dor da Júlia tem uma resposta no EcoTech:

| O que incomoda a Júlia                                 | Como o EcoTech responde                                                                                                                          |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Textos técnicos, longos ou difíceis de entender        | O assistente responde em português claro, em no máximo dois parágrafos curtos e sem Markdown (regras 1, 5 e 6 da instrução em `assets/js/ai.js`) |
| Dificuldade em encontrar informações confiáveis        | A instrução manda não inventar dados e avisar quando não tiver certeza de um número (regra 4)                                                    |
| Falta de tempo para se informar                        | 4 sugestões de pergunta e 6 lugares no globo enviam a pergunta com um clique (ver [Páginas e globo](#-páginas-e-globo))                          |
| Sensação de impotência diante dos problemas ambientais | Cada resposta liga o assunto a exemplos do dia a dia e a formas práticas de ajudar (regra 2)                                                     |

---

## 🌍 Páginas e globo

| Página   | Arquivo                | O que mostra                                                                                                                                                                       |
| -------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Início   | `index.html`           | Apresentação, objetivos, como funciona, dicas para otimizar a pergunta, o chat, o globo 3D e dois links: "Conheça mais sobre o Meio Ambiente" e "Conheça mais sobre nosso projeto" |
| Natureza | `assets/infopage.html` | Galeria de 3 fotos com animação de abertura e o explorador de notícias dos 7 continentes                                                                                           |
| Sobre    | `assets/sobre.html`    | O que é o EcoTech e as motivações do projeto, com botões de voltar para o início e para o chat                                                                                     |

**O globo da página inicial** gira sozinho, para quando o mouse passa por cima e mostra 6 lugares com ondas verdes pulsando. Clicar em um lugar manda a pergunta dele para o chat e rola a tela até a conversa:

| Lugar              | Pergunta enviada ao chat                                               |
| ------------------ | ---------------------------------------------------------------------- |
| Amazônia           | Por que a Floresta Amazônica é tão importante para o clima do planeta? |
| Pantanal           | Quais são as maiores ameaças ao Pantanal?                              |
| Groenlândia        | Por que o derretimento do gelo da Groenlândia preocupa os cientistas?  |
| Saara              | O que é desertificação e como ela pode ser evitada?                    |
| Barreira de Corais | O que causa o branqueamento dos corais?                                |
| Lixo no Pacífico   | O que é a grande mancha de lixo do Oceano Pacífico?                    |

<sub>Lista tirada de `assets/js/globo.js`. No celular o globo continua girando, mas não segue o dedo, para a página rolar normalmente.</sub>

Embaixo do campo de pergunta, 4 sugestões fazem o mesmo com um clique: "Como descartar pilhas usadas?", "Como economizar água em casa?", "O que é o aquecimento global?" e "Me passa uma receita de bolo". A última está ali de propósito: mostra o assistente recusando, com educação, um assunto fora do tema.

<details>
<summary>🎨 Ver o wireframe da página inicial</summary>

O wireframe é o rascunho da página inicial, desenhado à mão para planejar a organização dos elementos antes do desenvolvimento. Ele mostra o nome do projeto no topo, os espaços para textos, a área do chat com o campo "Digite sua dúvida" e o rodapé. Serviu de guia para a equipe, então a versão atual tem diferenças em relação ao desenho.

![Wireframe da página inicial](assets/images/wireframes/homePage.jpg)

</details>

---

## 💬 Como o chat responde

```mermaid
flowchart LR
  A["index.html<br/>pergunta, sugestão<br/>ou clique no globo"] --> B["app.js · Vue 3<br/>mostra Pensando..."]
  B --> C["ai.js<br/>instrução + 8 últimas<br/>mensagens"]
  C --> D["API Gemini<br/>lite → 3.8 → latest"]
  D --> E["limparMarkdown<br/>texto simples"]
  E --> B
  C -.-> S["servidor para<br/>esconder a chave"]
  classDef done stroke:#1FA851,stroke-width:2px
  classDef todo stroke-dasharray:5 5
  class A,B,C,D,E done
  class S todo
```

<sub>Borda verde = já existe no código · borda tracejada = ainda não existe · seta pontilhada = ligação ainda não feita</sub>

A pergunta pode chegar de três jeitos: digitada, por uma sugestão ou por um clique no globo. O `app.js` coloca a mensagem na tela, mostra "Pensando..." e trava o botão. O `ai.js` junta a instrução do assistente (só meio ambiente, português claro, sem inventar números) com as últimas 8 mensagens e pede a resposta ao primeiro modelo da lista. Se um modelo falha ou demora demais, ele passa para o próximo.

| Proteção               | Como funciona                                                                           |
| ---------------------- | --------------------------------------------------------------------------------------- |
| Modelo rápido primeiro | `gemini-3.5-flash-lite`, depois `gemini-3.8-flash` e `gemini-flash-latest`              |
| Limite de espera       | 25 s por modelo; passou disso, desiste e tenta o próximo                                |
| Nova tentativa         | Em erro 429 ou 503, espera 1,5 s e tenta o mesmo modelo mais uma vez                    |
| Contexto curto         | Envia só as 8 mensagens mais recentes                                                   |
| Resposta curta         | Até 600 tokens, temperatura 0,7 e a instrução de responder em no máximo dois parágrafos |
| Texto simples          | Pede para não usar Markdown e ainda limpa os `**`, `#` e listas com `*` que escaparem   |
| Antispam               | 2 s entre uma pergunta e outra                                                          |
| Filtro de segurança    | Se o Gemini bloquear a resposta, o chat pede para reformular a pergunta                 |
| Erros em português     | Traduz os códigos 400, 403, 429 e 503                                                   |

Saída real (Node.js 22, rodando o `ai.js` do repositório com as respostas da API simuladas, sem chamar a IA):

```text
sem chave no config.js          → Erro de autenticação na chave da API. Verifique o arquivo config.js.
validarCooldown(2000), 1ª vez   → true
validarCooldown(2000), de novo  → false
lite responde                   → "Separe o lixo seco do úmido."
                                  1 chamada(s): gemini-3.5-flash-lite · 0.0 s
resposta com Markdown           → "Reciclagem: separe o lixo.\n• papel\n• vidro"
                                  1 chamada(s): gemini-3.5-flash-lite · 0.0 s
lite não existe (404)           → "resposta do gemini-3.8-flash"
                                  2 chamada(s): gemini-3.5-flash-lite → gemini-3.8-flash · 0.0 s
cota esgotada (429) em todos    → Limite de perguntas atingido no momento. Aguarde alguns segundos e tente novamente.
                                  6 chamada(s): gemini-3.5-flash-lite → gemini-3.8-flash → gemini-flash-latest · 9.0 s
todos travados (sem resposta)   → A IA demorou demais para responder. Tente novamente em instantes.
                                  3 chamada(s): gemini-3.5-flash-lite → gemini-3.8-flash → gemini-flash-latest · 75.1 s
```

> [!NOTE]
> A chave vai dentro do endereço da requisição (`...:generateContent?key=...`), então qualquer pessoa que abrir as ferramentas do navegador (F12 → Network) consegue vê-la. Por isso o `config.js` não é publicado, e na [versão web](https://briandevbr.github.io/Ecotech/) o chat responde "Erro de autenticação na chave da API". O servidor intermediário do diagrama é o que vai resolver isso.

---

## 🗞️ Notícias por continente

Na página Natureza, o explorador percorre os 7 continentes: América do Sul, América do Norte, África, Ásia, Europa, Oceania e Antártida. Dá para trocar de continente pelos botões, pelas setas da tela, pelas setas ← → do teclado ou deslizando o dedo no celular. O continente escolhido acende no mapa-múndi e aparecem até 3 notícias, cada uma com o site de origem e a data ("Publicado em 04 DE NOV DE 2026").

As notícias não vêm de uma API: foram selecionadas à mão e ficam em `assets/data/noticias.js`, no objeto `window.ecotechNewsData`, com uma lista por continente.

| Campo         | Tipo no arquivo | Exemplo                                                                   | Observação                                                               |
| ------------- | --------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| _(chave)_     | texto           | `"south-america"`                                                         | Identificador do continente, o mesmo `slug` usado em `infopage.js`       |
| `title`       | texto           | `"Mexilhão-dourado avança na Amazônia e ameaça o sustento de pescadores"` | Vira o título clicável do card                                           |
| `url`         | texto           | `"https://brasil.mongabay.com/2026/11/..."`                               | Só links `http` e `https` são aceitos; outros fazem o card sumir         |
| `publishedAt` | texto           | `"20261104T120000Z"`                                                      | Data no formato `AAAAMMDDTHHMMSSZ`; o card usa só os 8 primeiros dígitos |

-   **Cobertura:** 21 notícias, 3 por continente, publicadas de fevereiro a novembro de 2026, de 4 sites: `pt.euronews.com` (13), `brasil.mongabay.com` (6), `news.mongabay.com` (1) e `www.antarctica.gov.au` (1).
-   **Peculiaridade:** a notícia sobre plástico em Angola não tem `publishedAt`, então o card dela aparece sem data. O código também aceita `socialimage` (foto do card) e `domain` (nome do site), mas nenhuma notícia usa esses campos hoje.

O mapa é o `assets/images/world-map.svg`, com dados do [Natural Earth](https://www.naturalearthdata.com/) pelo [Menelabs VectorAtlas](https://github.com/melenaos/Menelabs.VectorAtlas). O `infopage.js` carrega o arquivo para conseguir pintar cada continente; se não conseguir, mostra a mesma imagem parada.

---

## 👥 Time EcoTech

Projeto acadêmico do 2º período de ADS da UNINASSAU Olinda, feito por 9 pessoas. Cada pessoa trabalhou na própria branch e a liderança juntou tudo na `main` (ver [Contribuindo](#-contribuindo)).

| 👥 Pessoas | 🌐 Páginas | 📍 Lugares no globo |      📰 Notícias       | 🤖 Modelos Gemini |
| :--------: | :--------: | :-----------------: | :--------------------: | :---------------: |
|   **9**    |   **3**    |        **6**        | **21** (7 continentes) |       **3**       |

**Liderança**

| Papel               | Quem                                         |
| ------------------- | -------------------------------------------- |
| 👑 Líder do projeto | [David Brian](https://github.com/briandevbr) |

<table>
  <tr>
    <td align="center" width="20%"><a href="https://github.com/briandevbr"><img src="https://github.com/briandevbr.png?size=100" width="80" alt="David Brian"/><br/><b>David Brian</b></a><br/><sub>👑 Liderança · Vue 3 e globo</sub></td>
    <td align="center" width="20%"><a href="https://github.com/DaviPerrelli15"><img src="https://github.com/DaviPerrelli15.png?size=100" width="80" alt="Davi Perrelli"/><br/><b>Davi Perrelli</b></a><br/><sub>🤖 Chat com o Gemini</sub></td>
    <td align="center" width="20%"><a href="https://github.com/carloshenrique1611"><img src="https://github.com/carloshenrique1611.png?size=100" width="80" alt="Carlos Henrique"/><br/><b>Carlos Henrique</b></a><br/><sub>🎨 Visual da página inicial</sub></td>
    <td align="center" width="20%"><a href="https://github.com/kauaheinzel"><img src="https://github.com/kauaheinzel.png?size=100" width="80" alt="Kauã Heinzel"/><br/><b>Kauã Heinzel</b></a><br/><sub>🌿 Página Natureza e notícias</sub></td>
    <td align="center" width="20%"><a href="https://github.com/miguelitopereiraa-dev"><img src="https://github.com/miguelitopereiraa-dev.png?size=100" width="80" alt="Miguel Pereira"/><br/><b>Miguel Pereira</b></a><br/><sub>📖 Página Sobre</sub></td>
  </tr>
  <tr>
    <td align="center" width="20%"><a href="https://github.com/gui-cauadev"><img src="https://github.com/gui-cauadev.png?size=100" width="80" alt="Guilherme Cauã"/><br/><b>Guilherme Cauã</b></a><br/><sub>📝 Documentação</sub></td>
    <td align="center" width="20%"><a href="https://github.com/miguelarthur202"><img src="https://github.com/miguelarthur202.png?size=100" width="80" alt="Miguel Arthur"/><br/><b>Miguel Arthur</b></a><br/><sub>📝 Primeiro README</sub></td>
    <td align="center" width="20%"><a href="https://github.com/thiagoguimaraessf-afk"><img src="https://github.com/thiagoguimaraessf-afk.png?size=100" width="80" alt="Thiago Guimarães"/><br/><b>Thiago Guimarães</b></a><br/><sub>🌱 Equipe EcoTech</sub></td>
    <td align="center" width="20%"><a href="https://github.com/rayannemelo222"><img src="https://github.com/rayannemelo222.png?size=100" width="80" alt="Rayanne Melo"/><br/><b>Rayanne Melo</b></a><br/><sub>🌱 Equipe EcoTech</sub></td>
  </tr>
</table>

<sub>Os papéis vêm do histórico de commits da `main`.</sub>

---

## ⚙️ Tecnologias usadas

-   [HTML5](https://developer.mozilla.org/pt-BR/docs/Web/HTML): estrutura das 3 páginas (Início, Natureza e Sobre)
-   [CSS3](https://developer.mozilla.org/pt-BR/docs/Web/CSS): variáveis de tema, Grid, Flexbox, media queries e animações com `@keyframes`
-   JavaScript com [módulos ES](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules): `app.js`, `ai.js` e `globo.js` conversam por `import`/`export`; a [Fetch API](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API) chama o Gemini e o [AbortController](https://developer.mozilla.org/pt-BR/docs/Web/API/AbortController) corta a espera em 25 s
-   [Vue 3](https://vuejs.org/) via CDN ([unpkg](https://unpkg.com/)): chat reativo, sem etapa de build
-   [API Gemini](https://ai.google.dev/gemini-api/docs): respostas do assistente; a chave é criada no [Google AI Studio](https://aistudio.google.com/)
-   [globe.gl](https://github.com/vasturiano/globe.gl) 2.46.2 via CDN: globo 3D da página inicial, com as texturas do planeta do [three-globe](https://github.com/vasturiano/three-globe) 2.45.6
-   [Google Fonts](https://fonts.google.com/): Bodoni Moda e Montserrat no Início e na Natureza; DM Sans e Playfair Display na página Sobre
-   [Natural Earth](https://www.naturalearthdata.com/) via [Menelabs VectorAtlas](https://github.com/melenaos/Menelabs.VectorAtlas): mapa-múndi do explorador de continentes
-   [Unsplash](https://unsplash.com/): foto de floresta no topo da página Sobre, carregada direto do site
-   [GitHub Pages](https://pages.github.com/): hospedagem da [versão web](https://briandevbr.github.io/Ecotech/)
-   [Prettier](https://prettier.io/): padrão de formatação do código
-   Git + GitHub: versionamento, uma branch por pessoa e integração na `main` pela liderança

---

## 🚀 Como rodar

**Só quer ver?** Abra a [versão web](https://briandevbr.github.io/Ecotech/), publicada pelo GitHub Pages. As páginas, o globo e as notícias funcionam; o chat responde com erro de chave, porque a chave do Gemini não é publicada (ver [Como o chat responde](#-como-o-chat-responde)).

**Quer rodar e mexer no código?** Pré-requisitos: [Git](https://git-scm.com/downloads), [VS Code](https://code.visualstudio.com/) com a extensão [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) (ou [Python 3](https://www.python.org/downloads/)), internet e uma chave gratuita do [Google AI Studio](https://aistudio.google.com/).

```bash
git clone https://github.com/briandevbr/Ecotech.git
cd Ecotech
cp assets/js/config-exemplo.js assets/js/config.js
code .
```

Abra o `assets/js/config.js`, troque `COLE_SUA_CHAVE_AQUI` pela sua chave e salve. O `.gitignore` impede que esse arquivo vá para o GitHub.

No VS Code, clique com o botão direito no `index.html` e escolha **Open with Live Server**. O navegador abre `http://127.0.0.1:5500/index.html` com o chat, as sugestões e o globo girando. Sem o VS Code, rode `python3 -m http.server` na pasta do projeto e abra `http://localhost:8000`.

Duas pegadinhas:

-   **Abrir o `index.html` com dois cliques não funciona.** Fora de um servidor, o navegador bloqueia o `app.js` (módulo ES) e o chat aparece como texto cru: `{{ isSending ? "Pensando..." : "Enviar" }}`.
-   **Precisa de internet.** O Vue, o globe.gl, as texturas do planeta e as fontes vêm de CDN.

---

## 🤝 Contribuindo

O EcoTech é de todo o grupo e todo mundo contribui pelo mesmo caminho: cada pessoa trabalha na própria branch (no histórico há `carlos`, `Kauã`, `davipe` e `feat/pagina-sobre`, entre outras) e a liderança junta tudo na `main`, por Pull Request ou integrando e testando antes de enviar.

**Passo a passo**

1. Atualize a `main` e crie a sua branch: `git switch main`, `git pull` e `git switch -c feat/sua-tarefa`.
2. Faça commits pequenos, um assunto por vez.
3. Envie com `git push -u origin feat/sua-tarefa` e abra um Pull Request para a `main`.
4. A liderança revisa, testa no Live Server e faz o merge.

Nunca envie o `config.js`: ele tem a sua chave do Gemini e já está no `.gitignore`.

**Commits** seguem o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/): `tipo(escopo): descrição`, com o verbo no presente. Exemplos reais do histórico:

```text
feat(ai): integra api do gemini com fallback e protecoes de cota
style(chat): ajusta layout, divisao e cores das mensagens
content: adiciona notícias por continente
feat(vue): adiciona vue 3 via CDN
```

## 📄 Licença

Distribuído sob a licença [MIT](./LICENSE): use, estude e adapte à vontade, mantendo o aviso de copyright. O banner do cabeçalho foi feito para o projeto e segue a mesma licença. O mapa-múndi usa dados do [Natural Earth](https://www.naturalearthdata.com/) pelo [Menelabs VectorAtlas](https://github.com/melenaos/Menelabs.VectorAtlas), sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); a foto do topo da página Sobre é da [Unsplash](https://unsplash.com/); as fontes do Google Fonts e as texturas do globo seguem as licenças dos seus próprios autores.

---

<div align="center">
  <sub>Feito pelo time EcoTech 💚 · 2º período de ADS · UNINASSAU Olinda</sub><br/>
  <sub>Tecnologia e conhecimento por um futuro mais sustentável.</sub>
</div>
