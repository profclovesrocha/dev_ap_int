<div align="center">

# 🌱 EcoTech

> 🌐 Leia em [Português](./README.md)

<a href="#-how-the-chat-answers"><img src="./assets/readme/banner-planeta.en.svg" width="640" alt="Animated banner of EcoTech: starry sky and the curve of the planet with a green atmosphere and waves pulsing on places, with the phrases Ask anything about the environment, Click the globe, Gemini answers, Built by 9 people · ADS UNINASSAU"/></a>

[![Stack](https://skillicons.dev/icons?i=html,css,js,vue,git,github)](#️-technologies-used)

[![Live version](https://img.shields.io/badge/live%20version-online-1FA851?style=flat-square&logo=github&logoColor=white)](https://briandevbr.github.io/Ecotech/)
[![Status](https://img.shields.io/badge/status-in%20progress-orange?style=flat-square)](#-how-the-chat-answers)
[![MIT license](https://img.shields.io/badge/license-MIT-yellow?style=flat-square)](./LICENSE)
[![ADS](https://img.shields.io/badge/ADS-2nd%20semester-8B5CF6?style=flat-square)](#-two-courses-one-project)
[![Last commit](https://img.shields.io/github/last-commit/briandevbr/Ecotech?style=flat-square&label=last%20commit)](https://github.com/briandevbr/Ecotech/commits/main)

`Vue 3 via CDN · Gemini API · 3D globe · no build step · MIT`

**[🌐 Open the live version](https://briandevbr.github.io/Ecotech/)** &nbsp;·&nbsp; **[📘 Course repository](https://github.com/profclovesrocha/dev_ap_int)**

</div>

**EcoTech** is an environmental education platform: a chatbot powered by Google's Gemini AI answers questions about the environment in plain Portuguese, a 3D globe turns places on the planet into questions, and the Nature page brings environmental news from all 7 continents. It is a 2nd-semester ADS (Systems Analysis and Development) academic project, built to meet the requirements of two courses with a single delivery. **In progress:** the chat, the globe and the three pages already work; the next step is a middle server, so the Gemini key no longer lives in the browser.

---

## 📑 Table of Contents

-   [🗂️ Project Structure](#️-project-structure)
-   [🗂️ Project Structure - tree](#️-project-structure---tree)
-   [🎓 Two courses, one project](#-two-courses-one-project)
-   [🙋 Persona: who uses EcoTech](#-persona-who-uses-ecotech)
-   [🌍 Pages and globe](#-pages-and-globe)
-   [💬 How the chat answers](#-how-the-chat-answers)
-   [🗞️ News by continent](#️-news-by-continent)
-   [👥 EcoTech team](#-ecotech-team)
-   [⚙️ Technologies used](#️-technologies-used)
-   [🚀 How to run](#-how-to-run)
-   [🤝 Contributing](#-contributing)
-   [📄 License](#-license)

---

## 🗂️ Project Structure

| Path                          | Description                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `index.html`                  | Home page: project presentation, tips in "Como otimizar sua pergunta" (How to optimize your question), the chat with 4 sample questions, the 3D globe and links to the Nature and About pages                                                                                                                                                                                                          |
| `style.css`                   | Home page styles in Carlos's design: Bodoni Moda headings, green `#4ade80` as the accent, chat messages, suggestions, globe and two columns from 768 px up, with the globe pinned on the right                                                                                                                                                                                                         |
| `assets/infopage.html`        | Nature page: 3-photo gallery (giraffe, forest and tundra) with an opening animation, a shortcuts menu and the continent explorer                                                                                                                                                                                                                                                                       |
| `assets/infopage.css`         | Styles and animations of the Nature page                                                                                                                                                                                                                                                                                                                                                               |
| `assets/sobre.html`           | About page: what EcoTech is and why the project exists, with a side menu on mobile                                                                                                                                                                                                                                                                                                                     |
| `assets/sobre.css`            | About page styles, which used to live inside the HTML: black and white forest photo at the top and Playfair Display headings                                                                                                                                                                                                                                                                           |
| `assets/js/app.js`            | Vue 3: keeps the messages, locks sending while the AI thinks, offers the 4 sample questions and mounts the globe once the page has loaded                                                                                                                                                                                                                                                              |
| `assets/js/ai.js`             | Talks to the Gemini API: assistant instructions, 3 models in sequence, 25 s wait per model, history of the last 8 messages, Markdown cleanup and errors in Portuguese (see [How the chat answers](#-how-the-chat-answers))                                                                                                                                                                             |
| `assets/js/globo.js`          | 3D globe built with [globe.gl](https://github.com/vasturiano/globe.gl): spins on its own, stops under the mouse and has 6 clickable places that send a question to the chat                                                                                                                                                                                                                            |
| `assets/js/infopage.js`       | Continent explorer (switch with buttons, keyboard arrows or a swipe on mobile, highlighting the continent on the map), shortcuts menu and animations of the Nature page                                                                                                                                                                                                                                |
| `assets/js/config-exemplo.js` | Template for `config.js`, the file holding the Gemini key. The real `config.js` only lives on each person's computer                                                                                                                                                                                                                                                                                   |
| `assets/data/noticias.js`     | 21 environmental news items, 3 per continent (see [News by continent](#️-news-by-continent))                                                                                                                                                                                                                                                                                                           |
| `assets/images/`              | Logo, the 3 photos of the Nature page, the home page wireframe and the `world-map.svg` used by the explorer                                                                                                                                                                                                                                                                                            |
| `assets/readme/`              | README images: the animated header banner in SVG, in Portuguese (`banner-planeta.svg`) and in English (`banner-planeta.en.svg`), with a starry sky, the curve of the planet with a green atmosphere, waves pulsing on places and the three project phrases, animated with CSS only, no library; and the persona with the empathy map (`persona-julia.webp`, see [Persona](#-persona-who-uses-ecotech)) |
| `.gitignore`                  | Ignores `config.js`, so the Gemini key never reaches GitHub                                                                                                                                                                                                                                                                                                                                            |
| `.prettierrc`                 | [Prettier](https://prettier.io/) settings: 4 spaces, single quotes and lines up to 100 characters                                                                                                                                                                                                                                                                                                      |
| `LICENSE`                     | Text of the project's MIT license                                                                                                                                                                                                                                                                                                                                                                      |
| `README.en.md`                | This documentation in English                                                                                                                                                                                                                                                                                                                                                                          |
| `README.md`                   | This documentation in Portuguese                                                                                                                                                                                                                                                                                                                                                                       |

---

## 🗂️ Project Structure - tree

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

## 🎓 Two courses, one project

EcoTech meets the requirements of two 2nd-semester courses of Systems Analysis and Development (ADS) at UNINASSAU Olinda with a single delivery. Each requirement has a clear place in the code:

| Course                                                                                                                                      | Teacher | What it asks for                                          | Where it lives in EcoTech                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desenvolvimento de Aplicações para Internet, Internet Application Development ([repository](https://github.com/profclovesrocha/dev_ap_int)) | Cloves  | A web application that consumes at least one external API | `assets/js/ai.js` sends each question to the [Gemini API](https://ai.google.dev/gemini-api/docs) with `fetch` and shows the answer in the chat                  |
| Front End Frameworks                                                                                                                        | Alamy   | A website with a ChatBot, built with any framework        | The home page chat is built with [Vue 3](https://vuejs.org/) in `assets/js/app.js`: reactive messages, a button locked while the AI thinks and sample questions |

<sub>The globe and the fonts also come from the internet (through a CDN), but the API the code consumes and handles is Gemini.</sub>

---

## 🙋 Persona: who uses EcoTech

EcoTech's persona is **Júlia Martins**: 20 years old, a student from Olinda (PE, Brazil). She worries about the planet's future and wants to make more sustainable choices, but feels she still knows little and gets frustrated by technical, long or hard-to-understand texts. The chat was designed for her.

![EcoTech persona and empathy map, in Portuguese: Júlia Martins, 20, a student from Olinda, with her goal, needs, behavior, frustration, what she thinks and feels, sees, hears, says and does, pains, gains and how she connects to EcoTech](./assets/readme/persona-julia.webp)

<sub>Persona and empathy map, in Portuguese: what Júlia thinks and feels, sees, hears, says and does, her pains, her gains and her path to EcoTech.</sub>

**Her path:** looks for information about the environment → uses EcoTech to ask questions and learn → adopts sustainable habits and shares what she learned.

**From the empathy map to the code.** Each of Júlia's pains has an answer in EcoTech:

| What bothers Júlia                             | How EcoTech answers                                                                                                                                         |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Technical, long or hard-to-understand texts    | The assistant answers in plain Portuguese, in at most two short paragraphs and without Markdown (rules 1, 5 and 6 of the instructions in `assets/js/ai.js`) |
| Hard to find reliable information              | The instructions say not to make up data and to say so when unsure about a number (rule 4)                                                                  |
| Little time to keep informed                   | 4 suggested questions and 6 places on the globe send a question with one click (see [Pages and globe](#-pages-and-globe))                                   |
| Feeling powerless about environmental problems | Every answer connects the topic to everyday examples and practical ways to help (rule 2)                                                                    |

---

## 🌍 Pages and globe

| Page   | File                   | What it shows                                                                                                                                                                                                                                         |
| ------ | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home   | `index.html`           | Presentation, goals, how it works, tips to optimize the question, the chat, the 3D globe and two links: "Conheça mais sobre o Meio Ambiente" (Learn more about the environment) and "Conheça mais sobre nosso projeto" (Learn more about our project) |
| Nature | `assets/infopage.html` | 3-photo gallery with an opening animation and the news explorer for the 7 continents                                                                                                                                                                  |
| About  | `assets/sobre.html`    | What EcoTech is and why the project exists, with buttons back to the home page and to the chat                                                                                                                                                        |

**The home page globe** spins on its own, stops when the mouse is over it and shows 6 places with pulsing green waves. Clicking a place sends its question to the chat and scrolls the page to the conversation:

| Place                                    | Question sent to the chat                                           |
| ---------------------------------------- | ------------------------------------------------------------------- |
| Amazônia                                 | Why is the Amazon rainforest so important for the planet's climate? |
| Pantanal                                 | What are the biggest threats to the Pantanal?                       |
| Groenlândia (Greenland)                  | Why does the melting of Greenland's ice worry scientists?           |
| Saara (Sahara)                           | What is desertification and how can it be prevented?                |
| Barreira de Corais (Great Barrier Reef)  | What causes coral bleaching?                                        |
| Lixo no Pacífico (Pacific garbage patch) | What is the Great Pacific Garbage Patch?                            |

<sub>List taken from `assets/js/globo.js`. The questions are sent in Portuguese and translated here. On mobile the globe keeps spinning but does not follow the finger, so the page scrolls normally.</sub>

Below the question field, 4 suggestions do the same with one click: "How do I dispose of used batteries?", "How can I save water at home?", "What is global warming?" and "Give me a cake recipe". The last one is there on purpose: it shows the assistant politely declining an off-topic question.

<details>
<summary>🎨 See the home page wireframe</summary>

The wireframe is the hand-drawn draft of the home page, made to plan the layout before development. It shows the project name at the top, the text areas, the chat area with the "Digite sua dúvida" (Type your question) field and the footer. It guided the team, so the current version differs from the drawing.

![Home page wireframe](assets/images/wireframes/homePage.jpg)

</details>

---

## 💬 How the chat answers

```mermaid
flowchart LR
  A["index.html<br/>question, suggestion<br/>or globe click"] --> B["app.js · Vue 3<br/>shows Pensando..."]
  B --> C["ai.js<br/>instructions + last 8<br/>messages"]
  C --> D["Gemini API<br/>lite → 3.8 → latest"]
  D --> E["limparMarkdown<br/>plain text"]
  E --> B
  C -.-> S["server to<br/>hide the key"]
  classDef done stroke:#1FA851,stroke-width:2px
  classDef todo stroke-dasharray:5 5
  class A,B,C,D,E done
  class S todo
```

<sub>Green border = already in the code · dashed border = does not exist yet · dotted arrow = connection not made yet</sub>

A question can arrive in three ways: typed, from a suggestion or from a click on the globe. `app.js` puts the message on screen, shows "Pensando..." (Thinking...) and locks the button. `ai.js` combines the assistant instructions (environment only, plain Portuguese, no made-up numbers) with the last 8 messages and asks the first model on the list. If a model fails or takes too long, it moves on to the next one.

| Safeguard            | How it works                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------- |
| Fast model first     | `gemini-3.5-flash-lite`, then `gemini-3.8-flash` and `gemini-flash-latest`               |
| Wait limit           | 25 s per model; after that, it gives up and tries the next one                           |
| Retry                | On a 429 or 503 error, waits 1.5 s and tries the same model once more                    |
| Short context        | Sends only the 8 most recent messages                                                    |
| Short answer         | Up to 600 tokens, temperature 0.7 and an instruction to answer in at most two paragraphs |
| Plain text           | Asks for no Markdown and still strips any `**`, `#` and `*` lists that slip through      |
| Anti-spam            | 2 s between one question and the next                                                    |
| Safety filter        | If Gemini blocks the answer, the chat asks the user to rephrase the question             |
| Errors in Portuguese | Translates the 400, 403, 429 and 503 codes                                               |

Real output (Node.js 22, running the repository's `ai.js` with simulated API responses, without calling the AI; the messages are in Portuguese, like the site):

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

<sub>Cases, in order: no key in config.js · cooldown on the 1st call and right after · lite model answers · answer with Markdown · lite model missing (404) · quota exhausted (429) on every model · no model answers.</sub>

> [!NOTE]
> The key travels inside the request address (`...:generateContent?key=...`), so anyone who opens the browser's developer tools (F12 → Network) can see it. That is why `config.js` is not published, and on the [live version](https://briandevbr.github.io/Ecotech/) the chat replies "Erro de autenticação na chave da API" (API key authentication error). The middle server in the diagram is what will fix this.

---

## 🗞️ News by continent

On the Nature page, the explorer goes through the 7 continents: South America, North America, Africa, Asia, Europe, Oceania and Antarctica. You can switch continents with the buttons, the on-screen arrows, the ← → keyboard arrows or a finger swipe on mobile. The chosen continent lights up on the world map and up to 3 news items appear, each with its source site and date ("Publicado em 04 DE NOV DE 2026", Published on Nov 4, 2026).

The news items do not come from an API: they were hand-picked and live in `assets/data/noticias.js`, in the `window.ecotechNewsData` object, with one list per continent.

| Field         | Type in the file | Example                                                                   | Note                                                                         |
| ------------- | ---------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| _(key)_       | text             | `"south-america"`                                                         | Continent identifier, the same `slug` used in `infopage.js`                  |
| `title`       | text             | `"Mexilhão-dourado avança na Amazônia e ameaça o sustento de pescadores"` | Becomes the clickable card title                                             |
| `url`         | text             | `"https://brasil.mongabay.com/2026/11/..."`                               | Only `http` and `https` links are accepted; anything else hides the card     |
| `publishedAt` | text             | `"20261104T120000Z"`                                                      | Date in the `YYYYMMDDTHHMMSSZ` format; the card only uses the first 8 digits |

-   **Coverage:** 21 news items, 3 per continent, published from February to November 2026, from 4 sites: `pt.euronews.com` (13), `brasil.mongabay.com` (6), `news.mongabay.com` (1) and `www.antarctica.gov.au` (1).
-   **Quirk:** the news item about plastic in Angola has no `publishedAt`, so its card shows no date. The code also accepts `socialimage` (card photo) and `domain` (site name), but no news item uses these fields today.

The map is `assets/images/world-map.svg`, with [Natural Earth](https://www.naturalearthdata.com/) data through [Menelabs VectorAtlas](https://github.com/melenaos/Menelabs.VectorAtlas). `infopage.js` loads the file so it can color each continent; if it cannot, it shows the same image without highlights.

---

## 👥 EcoTech team

A 2nd-semester ADS academic project at UNINASSAU Olinda, built by 9 people. Each person worked on their own branch and the project lead merged everything into `main` (see [Contributing](#-contributing)).

| 👥 People | 🌐 Pages | 📍 Places on the globe |     📰 News items     | 🤖 Gemini models |
| :-------: | :------: | :--------------------: | :-------------------: | :--------------: |
|   **9**   |  **3**   |         **6**          | **21** (7 continents) |      **3**       |

**Leadership**

| Role            | Who                                          |
| --------------- | -------------------------------------------- |
| 👑 Project lead | [David Brian](https://github.com/briandevbr) |

<table>
  <tr>
    <td align="center" width="20%"><a href="https://github.com/briandevbr"><img src="https://github.com/briandevbr.png?size=100" width="80" alt="David Brian"/><br/><b>David Brian</b></a><br/><sub>👑 Lead · Vue 3 and globe</sub></td>
    <td align="center" width="20%"><a href="https://github.com/DaviPerrelli15"><img src="https://github.com/DaviPerrelli15.png?size=100" width="80" alt="Davi Perrelli"/><br/><b>Davi Perrelli</b></a><br/><sub>🤖 Gemini chat</sub></td>
    <td align="center" width="20%"><a href="https://github.com/carloshenrique1611"><img src="https://github.com/carloshenrique1611.png?size=100" width="80" alt="Carlos Henrique"/><br/><b>Carlos Henrique</b></a><br/><sub>🎨 Home page design</sub></td>
    <td align="center" width="20%"><a href="https://github.com/kauaheinzel"><img src="https://github.com/kauaheinzel.png?size=100" width="80" alt="Kauã Heinzel"/><br/><b>Kauã Heinzel</b></a><br/><sub>🌿 Nature page and news</sub></td>
    <td align="center" width="20%"><a href="https://github.com/miguelitopereiraa-dev"><img src="https://github.com/miguelitopereiraa-dev.png?size=100" width="80" alt="Miguel Pereira"/><br/><b>Miguel Pereira</b></a><br/><sub>📖 About page</sub></td>
  </tr>
  <tr>
    <td align="center" width="20%"><a href="https://github.com/gui-cauadev"><img src="https://github.com/gui-cauadev.png?size=100" width="80" alt="Guilherme Cauã"/><br/><b>Guilherme Cauã</b></a><br/><sub>📝 Documentation</sub></td>
    <td align="center" width="20%"><a href="https://github.com/miguelarthur202"><img src="https://github.com/miguelarthur202.png?size=100" width="80" alt="Miguel Arthur"/><br/><b>Miguel Arthur</b></a><br/><sub>📝 First README</sub></td>
    <td align="center" width="20%"><a href="https://github.com/thiagoguimaraessf-afk"><img src="https://github.com/thiagoguimaraessf-afk.png?size=100" width="80" alt="Thiago Guimarães"/><br/><b>Thiago Guimarães</b></a><br/><sub>🌱 EcoTech team</sub></td>
    <td align="center" width="20%"><a href="https://github.com/rayannemelo222"><img src="https://github.com/rayannemelo222.png?size=100" width="80" alt="Rayanne Melo"/><br/><b>Rayanne Melo</b></a><br/><sub>🌱 EcoTech team</sub></td>
  </tr>
</table>

<sub>Roles come from the commit history of `main`.</sub>

---

## ⚙️ Technologies used

-   [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML): structure of the 3 pages (Home, Nature and About)
-   [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS): theme variables, Grid, Flexbox, media queries and `@keyframes` animations
-   JavaScript with [ES modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules): `app.js`, `ai.js` and `globo.js` talk through `import`/`export`; the [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) calls Gemini and [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) cuts the wait at 25 s
-   [Vue 3](https://vuejs.org/) via CDN ([unpkg](https://unpkg.com/)): reactive chat, no build step
-   [Gemini API](https://ai.google.dev/gemini-api/docs): the assistant's answers; the key is created in [Google AI Studio](https://aistudio.google.com/)
-   [globe.gl](https://github.com/vasturiano/globe.gl) 2.46.2 via CDN: the home page 3D globe, with planet textures from [three-globe](https://github.com/vasturiano/three-globe) 2.45.6
-   [Google Fonts](https://fonts.google.com/): Bodoni Moda and Montserrat on the Home and Nature pages; DM Sans and Playfair Display on the About page
-   [Natural Earth](https://www.naturalearthdata.com/) via [Menelabs VectorAtlas](https://github.com/melenaos/Menelabs.VectorAtlas): world map of the continent explorer
-   [Unsplash](https://unsplash.com/): forest photo at the top of the About page, loaded straight from the site
-   [GitHub Pages](https://pages.github.com/): hosting of the [live version](https://briandevbr.github.io/Ecotech/)
-   [Prettier](https://prettier.io/): code formatting standard
-   Git + GitHub: version control, one branch per person and integration into `main` by the project lead

---

## 🚀 How to run

**Just want to see it?** Open the [live version](https://briandevbr.github.io/Ecotech/), published with GitHub Pages. The pages, the globe and the news work; the chat replies with a key error, because the Gemini key is not published (see [How the chat answers](#-how-the-chat-answers)).

**Want to run it and change the code?** Prerequisites: [Git](https://git-scm.com/downloads), [VS Code](https://code.visualstudio.com/) with the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension (or [Python 3](https://www.python.org/downloads/)), an internet connection and a free key from [Google AI Studio](https://aistudio.google.com/).

```bash
git clone https://github.com/briandevbr/Ecotech.git
cd Ecotech
cp assets/js/config-exemplo.js assets/js/config.js
code .
```

Open `assets/js/config.js`, replace `COLE_SUA_CHAVE_AQUI` (paste your key here) with your key and save. `.gitignore` keeps this file away from GitHub.

In VS Code, right-click `index.html` and choose **Open with Live Server**. The browser opens `http://127.0.0.1:5500/index.html` with the chat, the suggestions and the spinning globe. Without VS Code, run `python3 -m http.server` in the project folder and open `http://localhost:8000`.

Two gotchas:

-   **Double-clicking `index.html` does not work.** Outside a server, the browser blocks `app.js` (an ES module) and the chat shows up as raw text: `{{ isSending ? "Pensando..." : "Enviar" }}`.
-   **It needs internet.** Vue, globe.gl, the planet textures and the fonts come from a CDN.

---

## 🤝 Contributing

EcoTech belongs to the whole group and everyone contributes the same way: each person works on their own branch (the history has `carlos`, `Kauã`, `davipe` and `feat/pagina-sobre`, among others) and the project lead merges everything into `main`, through a Pull Request or by integrating and testing before pushing.

**Step by step**

1. Update `main` and create your branch: `git switch main`, `git pull` and `git switch -c feat/your-task`.
2. Make small commits, one subject at a time.
3. Push with `git push -u origin feat/your-task` and open a Pull Request to `main`.
4. The project lead reviews it, tests it with Live Server and merges it.

Never push `config.js`: it holds your Gemini key and is already in `.gitignore`.

**Commits** follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/): `type(scope): description`, with the verb in the present tense (in Portuguese). Real examples from the history:

```text
feat(ai): integra api do gemini com fallback e protecoes de cota
style(chat): ajusta layout, divisao e cores das mensagens
content: adiciona notícias por continente
feat(vue): adiciona vue 3 via CDN
```

## 📄 License

Distributed under the [MIT](./LICENSE) license: use, study and adapt it freely, keeping the copyright notice. The header banner was made for the project and follows the same license. The world map uses [Natural Earth](https://www.naturalearthdata.com/) data through [Menelabs VectorAtlas](https://github.com/melenaos/Menelabs.VectorAtlas), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); the photo at the top of the About page comes from [Unsplash](https://unsplash.com/); the Google Fonts and the globe textures follow their own authors' licenses.

---

<div align="center">
  <sub>Made by the EcoTech team 💚 · 2nd semester of ADS · UNINASSAU Olinda</sub><br/>
  <sub>Technology and knowledge for a more sustainable future.</sub>
</div>
