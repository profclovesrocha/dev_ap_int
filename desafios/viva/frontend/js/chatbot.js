// Vivi — interface do chatbot. As respostas vêm da API Express do próprio VIVA.
(function iniciarVivi() {
  if (document.getElementById("vivi-launcher")) return;

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.id = "vivi-launcher";
  launcher.className = "vivi-launcher";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "vivi-panel");
  launcher.innerHTML = '<span class="vivi-launcher__icon" aria-hidden="true">✦</span><span>Fale com a Vivi</span>';

  const panel = document.createElement("section");
  panel.id = "vivi-panel";
  panel.className = "vivi-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Assistente virtual Vivi");
  panel.setAttribute("aria-modal", "false");
  panel.hidden = true;

  panel.innerHTML = `
    <header class="vivi-header">
      <div class="vivi-avatar" aria-hidden="true">✿</div>
      <div class="vivi-header__text">
        <strong>Vivi</strong>
        <span>Assistente virtual do VIVA</span>
      </div>
      <button class="vivi-close" type="button" aria-label="Fechar conversa">×</button>
    </header>

    <div class="vivi-messages" id="vivi-messages" role="log" aria-live="polite" aria-relevant="additions"></div>

    <div class="vivi-suggestions" id="vivi-suggestions" aria-label="Sugestões de perguntas">
      <button type="button">Quais serviços existem?</button>
      <button type="button">Quero orientação</button>
      <button type="button">Como registro um problema?</button>
    </div>

    <form class="vivi-form" id="vivi-form">
      <input
        id="vivi-input"
        type="text"
        maxlength="500"
        autocomplete="off"
        placeholder="Digite sua pergunta..."
        aria-label="Digite sua pergunta"
      >
      <button type="submit" aria-label="Enviar mensagem">➤</button>
    </form>

    <div class="vivi-disclaimer">
      A Vivi é informativa, não substitui serviços oficiais.
      Não envie dados pessoais ou relatos íntimos.
    </div>
  `;

  document.body.append(launcher, panel);

  const messages = panel.querySelector("#vivi-messages");
  const form = panel.querySelector("#vivi-form");
  const input = panel.querySelector("#vivi-input");
  const sendButton = form.querySelector("button");
  const suggestions = panel.querySelector("#vivi-suggestions");

  function rolarMensagens() {
    messages.scrollTop = messages.scrollHeight;
  }

  // Cria os elementos com textContent para evitar interpretar mensagens como HTML.
  function adicionarMensagem(texto, tipo, dados = {}) {
    const article = document.createElement("article");
    article.className = `vivi-message vivi-message--${tipo}`;

    const paragrafo = document.createElement("p");
    paragrafo.textContent = texto;
    article.append(paragrafo);

    if (Array.isArray(dados.servicos) && dados.servicos.length) {
      const lista = document.createElement("div");
      lista.className = "vivi-message__services";

      dados.servicos.forEach((servico) => {
        const card = document.createElement("div");
        card.className = "vivi-service";

        const nome = document.createElement("strong");
        nome.textContent = servico.nome;
        card.append(nome);

        const detalhes = [
          servico.bairro,
          servico.endereco,
          servico.telefone ? `Telefone: ${servico.telefone}` : "",
          servico.whatsapp ? `WhatsApp: ${servico.whatsapp}` : "",
          servico.horario,
          servico.descricao
        ].filter(Boolean).join(" · ");

        const descricao = document.createElement("span");
        descricao.textContent = detalhes;
        card.append(descricao);

        if (servico.fonteUrl) {
          const fonte = document.createElement("a");
          fonte.href = servico.fonteUrl;
          fonte.target = "_blank";
          fonte.rel = "noopener noreferrer";
          fonte.textContent = "Consultar fonte oficial";
          card.append(fonte);
        }

        lista.append(card);
      });

      article.append(lista);
    }

    if (Array.isArray(dados.links) && dados.links.length) {
      const links = document.createElement("div");
      links.className = "vivi-links";

      dados.links.forEach((item) => {
        const link = document.createElement("a");
        link.href = item.url;
        link.textContent = item.texto;
        links.append(link);
      });

      article.append(links);
    }

    messages.append(article);
    rolarMensagens();
  }

  function abrir() {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    launcher.hidden = true;
    input.focus();
  }

  function fechar() {
    panel.hidden = true;
    launcher.hidden = false;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  async function enviar(texto) {
    const pergunta = texto.trim();

    if (!pergunta || sendButton.disabled) return;

    adicionarMensagem(pergunta, "user");
    input.value = "";
    sendButton.disabled = true;
    sendButton.textContent = "…";

    try {
      const resposta = await fetch("/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ mensagem: pergunta }),
        signal: AbortSignal.timeout(12000)
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || "Não foi possível enviar a mensagem.");
      }

      adicionarMensagem(
        dados.mensagem || "Não consegui preparar uma resposta.",
        "bot",
        dados
      );

    } catch (erro) {
      adicionarMensagem(
        "Não consegui me conectar ao serviço neste momento. Você pode acessar diretamente as páginas do VIVA pelo menu.",
        "bot",
        {
          links: [
            { texto: "Página inicial", url: "/index.html" },
            { texto: "Serviços de apoio", url: "/servicos.html" }
          ]
        }
      );

    } finally {
      sendButton.disabled = false;
      sendButton.textContent = "➤";
      input.focus();
    }
  }

  launcher.addEventListener("click", abrir);

  panel.querySelector(".vivi-close").addEventListener("click", fechar);

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    enviar(input.value);
  });

  suggestions.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button");
    if (botao) enviar(botao.textContent);
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !panel.hidden) {
      fechar();
    }
  });

  adicionarMensagem(
    "Olá! Sou a Vivi, assistente virtual do VIVA. Posso ajudar você a encontrar serviços, conhecer orientações, acessar informações para meninas e adolescentes, registrar um problema urbano ou acompanhar um protocolo. O que você gostaria de saber?",
    "bot"
  );
})();