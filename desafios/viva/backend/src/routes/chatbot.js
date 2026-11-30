// VIVA — API da assistente virtual Vivi.
// A lógica é baseada em intenções e em dados reais do banco; não inventa serviços.
const express = require("express");
const banco = require("../database/banco");
const { PADRAO_PROTOCOLO } = require("../utils/protocolo");

const router = express.Router();

const LINKS = {
  inicio: "/index.html",
  servicos: "/servicos.html",
  orientacoes: "/orientacoes.html",
  menores: "/menores.html",
  registrar: "/registrar.html",
  acompanhar: "/acompanhar.html"
};

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function listarServicos(categorias = []) {
  const todos = banco.prepare(`
    SELECT nome, categoria, bairro, endereco, telefone, whatsapp,
           horario, descricao, abrangencia, fonte_url AS fonteUrl,
           verificado_em AS verificadoEm
    FROM servicos
    WHERE ativo = 1 AND fonte_url IS NOT NULL AND verificado_em IS NOT NULL
    ORDER BY nome
  `).all();

  if (!categorias.length) return todos.slice(0, 4);
  return todos.filter((servico) => categorias.includes(servico.categoria)).slice(0, 5);
}

function resposta(texto, opcoes = {}) {
  return {
    mensagem: texto,
    links: opcoes.links || [],
    servicos: opcoes.servicos || []
  };
}

function identificarIntencao(texto) {
  // Prioriza sinais de emergência antes de qualquer outra intenção.
  if (/\b(perigo|emergencia|risco imediato|ameac|agressao|violencia acontecendo)/.test(texto)) return "emergencia";
  if (/\b(VIVA-\d{4}-[A-Z2-9]{4}-[A-Z2-9]{4})\b/i.test(texto)) return "protocolo";
  if (/\b(oi|ola|bom dia|boa tarde|boa noite|tudo bem|e ai)\b/.test(texto)) return "saudacao";
  if (/\b(obrigad[oa]|valeu|agradeco|agradecida)\b/.test(texto)) return "agradecimento";
  if (/\b(protocolo|acompanhar|andamento|consultar registro|meu registro)\b/.test(texto)) return "acompanhar";
  if (/\b(registrar|registro|iluminacao|iluminacao publica|mato alto|terreno abandonado|problema urbano|rua escura)\b/.test(texto)) return "registrar";
  if (/\b(adolescente|menina|crianca|disque 100|conselho tutelar|eca)\b/.test(texto)) return "menores";
  if (/\b(juridic|advogad|defensoria|medida protetiva|direitos)/.test(texto)) return "juridico";
  if (/\b(psicolog|psicossocial|acolhimento|apoio emocional)/.test(texto)) return "psicossocial";
  if (/\b(delegacia|policia|atendimento policial)\b/.test(texto)) return "policial";
  if (/\b(servico|servicos|instituicao|instituicoes|endereco|telefone|contato|onde buscar ajuda|onde encontro ajuda|atendimento)\b/.test(texto)) return "servicos";
 if (/\b(orientacao|orientacoes|quero orientacao|preciso de orientacao|informacoes|informacao|violencia|tipos de violencia|violencia fisica|violencia psicologica|violencia sexual|violencia moral|violencia patrimonial|meus direitos)\b/.test(texto)) return "orientacoes";

if (/\b(ajuda|menu|o que voce faz|como funciona|quero ajuda|preciso de ajuda)\b/.test(texto)) return "menu";
  return "desconhecida";
}

// Consulta um protocolo somente quando a própria usuária envia um código válido.
// Nenhuma conversa ou mensagem é armazenada.
function consultarProtocolo(codigo) {
  const protocolo = codigo.toUpperCase();
  if (!PADRAO_PROTOCOLO.test(protocolo)) return null;

  return banco.prepare(`
    SELECT protocolo, categoria, bairro, status, criado_em AS criadoEm
    FROM registros WHERE protocolo = ?
  `).get(protocolo) || null;
}

router.post("/", (req, res) => {
  const mensagem = typeof req.body?.mensagem === "string" ? req.body.mensagem.trim() : "";

  if (!mensagem || mensagem.length > 500) {
    return res.status(400).json({ erro: "Envie uma mensagem de até 500 caracteres." });
  }

  const texto = normalizar(mensagem);
  const protocoloEncontrado = mensagem.match(/VIVA-\d{4}-[A-Z2-9]{4}-[A-Z2-9]{4}/i);

  if (protocoloEncontrado) {
    const registro = consultarProtocolo(protocoloEncontrado[0]);

    if (!registro) {
      return res.json(resposta(
        "Não encontrei esse protocolo. Confira o código digitado ou acesse a página de acompanhamento.",
        { links: [{ texto: "Acompanhar protocolo", url: LINKS.acompanhar }] }
      ));
    }

    const status = {
      recebido: "Recebido",
      em_analise: "Em análise",
      encaminhado: "Encaminhado",
      concluido: "Concluído"
    }[registro.status] || "Indisponível";

    return res.json(resposta(
      `Encontrei o protocolo ${registro.protocolo}. Status atual: ${status}. Categoria: ${registro.categoria}. Bairro: ${registro.bairro}. Lembrete: o VIVA é um projeto acadêmico e não encaminha registros automaticamente aos órgãos públicos.`,
      { links: [{ texto: "Abrir acompanhamento", url: LINKS.acompanhar }] }
    ));
  }

  const intencao = identificarIntencao(texto);

  switch (intencao) {
    case "emergencia":
      return res.json(resposta(
        "Se você ou outra pessoa estiver em perigo imediato, procure um local seguro se puder e ligue 190. Para orientação e atendimento à mulher, o Ligue 180 funciona gratuitamente. A Vivi não é um serviço de emergência."
      ));

    case "saudacao":
      return res.json(resposta(
        "Olá! Sou a Vivi, assistente virtual do VIVA. Posso ajudar você a encontrar serviços, conhecer orientações, acessar o espaço para meninas e adolescentes, registrar um problema urbano ou acompanhar um protocolo.",
        { links: [
          { texto: "Serviços de apoio", url: LINKS.servicos },
          { texto: "Orientações", url: LINKS.orientacoes },
          { texto: "Registrar problema", url: LINKS.registrar }
        ] }
      ));

    case "agradecimento":
      return res.json(resposta("Por nada! Estou aqui para ajudar você a encontrar as informações disponíveis no VIVA."));

    case "acompanhar":
      return res.json(resposta(
        "Para consultar um registro, informe aqui o código completo do protocolo (formato VIVA-2026-XXXX-XXXX) ou acesse a página de acompanhamento. Não envie dados pessoais.",
        { links: [{ texto: "Acompanhar protocolo", url: LINKS.acompanhar }] }
      ));

    case "registrar":
      return res.json(resposta(
        "O VIVA permite registrar problemas urbanos, como iluminação precária, locais abandonados e falta de manutenção. O formulário solicita categoria, bairro e descrição. Não informe nomes, telefones ou endereços exatos. Os registros são acadêmicos e não são enviados automaticamente à Prefeitura.",
        { links: [{ texto: "Registrar problema urbano", url: LINKS.registrar }] }
      ));

    case "menores":
      return res.json(resposta(
        "O espaço para meninas e adolescentes reúne informações sobre direitos e canais oficiais de apoio. Se você for menor de idade e precisar de ajuda, procure também um adulto de confiança. Em perigo imediato, ligue 190; para comunicar violações de direitos de crianças e adolescentes, existe o Disque 100.",
        { links: [{ texto: "Acessar espaço para meninas e adolescentes", url: LINKS.menores }] }
      ));

    case "juridico": {
      const servicos = listarServicos(["juridico"]);
      return res.json(resposta(
        servicos.length ? "Encontrei estas opções de orientação jurídica cadastradas no VIVA:" : "Não há serviços jurídicos disponíveis na lista cadastrada no momento. Consulte a página de serviços para ver as informações atualizadas.",
        { servicos, links: [{ texto: "Ver todos os serviços", url: LINKS.servicos }] }
      ));
    }

    case "psicossocial": {
      const servicos = listarServicos(["psicossocial", "acolhimento"]);
      return res.json(resposta(
        servicos.length ? "Estas são algumas opções de acolhimento e apoio cadastradas no VIVA. Confira os detalhes e a fonte oficial antes de se deslocar:" : "Não encontrei opções dessa categoria na lista cadastrada. Consulte a página de serviços.",
        { servicos, links: [{ texto: "Ver todos os serviços", url: LINKS.servicos }] }
      ));
    }

    case "policial": {
      const servicos = listarServicos(["policial"]);
      return res.json(resposta(
        servicos.length ? "Encontrei este serviço policial na lista do VIVA. Confira a fonte oficial para confirmar endereço e atendimento:" : "Não encontrei um serviço policial especializado na lista cadastrada. Em emergência, ligue 190. Você também pode consultar a página de serviços.",
        { servicos, links: [{ texto: "Ver serviços de apoio", url: LINKS.servicos }] }
      ));
    }

    case "servicos": {
      const servicos = listarServicos();
      return res.json(resposta(
        servicos.length ? "Estes são alguns serviços cadastrados no VIVA. Você também pode me dizer se procura acolhimento, orientação jurídica ou atendimento policial:" : "A lista de serviços não está disponível neste momento. Tente novamente mais tarde.",
        { servicos, links: [{ texto: "Abrir página de serviços", url: LINKS.servicos }] }
      ));
    }

    case "orientacoes":
  return res.json(resposta(
    "Claro! O VIVA possui uma área dedicada a orientações sobre os diferentes tipos de violência contra a mulher, direitos e formas de buscar ajuda. Você pode encontrar informações sobre violência física, psicológica, sexual, moral e patrimonial. Se precisar de atendimento, também pode consultar nossos serviços de apoio.",
    {
      links: [
        { texto: "Consultar orientações", url: LINKS.orientacoes },
        { texto: "Ver serviços de apoio", url: LINKS.servicos }
      ]
    }
  ));
    
      

    case "menu":
      return res.json(resposta(
        "Posso ajudar com serviços de apoio, orientações, informações para meninas e adolescentes, registro de problemas urbanos ou acompanhamento de protocolos. Sobre qual assunto você gostaria de saber?"
      ));

    default:
      return res.json(resposta(
        "Ainda não consegui identificar sua pergunta. Posso ajudar com serviços de apoio, orientação jurídica, acolhimento, informações para meninas e adolescentes, registro de problemas urbanos ou acompanhamento de protocolos. Tente perguntar usando um desses assuntos."
      ));
  }
});

module.exports = router;