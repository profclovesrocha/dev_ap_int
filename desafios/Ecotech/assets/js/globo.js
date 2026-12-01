// Globo 3D interativo, feito com a biblioteca globe.gl (carregada no index.html).
// Cada ponto marca um lugar importante para o meio ambiente.
// Ao clicar num ponto, a pergunta daquele lugar é enviada para o chat.

const TEXTURAS = "https://unpkg.com/three-globe@2.45.6/example/img/";

const LUGARES = [
  {
    nome: "Amazônia",
    lat: -3.4,
    lng: -62.2,
    pergunta: "Por que a Floresta Amazônica é tão importante para o clima do planeta?"
  },
  {
    nome: "Pantanal",
    lat: -17.6,
    lng: -57.4,
    pergunta: "Quais são as maiores ameaças ao Pantanal?"
  },
  {
    nome: "Groenlândia",
    lat: 72.0,
    lng: -40.0,
    pergunta: "Por que o derretimento do gelo da Groenlândia preocupa os cientistas?"
  },
  {
    nome: "Saara",
    lat: 23.4,
    lng: 13.0,
    pergunta: "O que é desertificação e como ela pode ser evitada?"
  },
  {
    nome: "Barreira de Corais",
    lat: -18.3,
    lng: 147.7,
    pergunta: "O que causa o branqueamento dos corais?"
  },
  {
    nome: "Lixo no Pacífico",
    lat: 32.0,
    lng: -145.0,
    pergunta: "O que é a grande mancha de lixo do Oceano Pacífico?"
  }
];

// Cria o botão (bolinha + nome) que aparece em cima de cada lugar
function criarPonto(lugar, perguntar) {
  const ponto = document.createElement("button");
  ponto.type = "button";
  ponto.className = "globo-ponto";
  ponto.title = lugar.pergunta;
  ponto.addEventListener("click", () => perguntar(lugar.pergunta));

  const nome = document.createElement("span");
  nome.className = "globo-ponto__nome";
  nome.textContent = lugar.nome;
  ponto.appendChild(nome);

  return ponto;
}

export function iniciarGlobo(elemento, perguntar) {
  // Sem internet a biblioteca não carrega: o espaço fica vazio, mas o chat continua funcionando
  if (!elemento || typeof Globe === "undefined") return;

  const globo = new Globe(elemento)
    .backgroundColor("rgba(0, 0, 0, 0)") // fundo transparente, combina com a página
    .globeImageUrl(TEXTURAS + "earth-blue-marble.jpg")
    .bumpImageUrl(TEXTURAS + "earth-topology.png") // relevo das montanhas
    .atmosphereColor("#4ade80") // brilho verde em volta do planeta
    .atmosphereAltitude(0.18)
    // Ondas verdes pulsando em cada lugar
    .ringsData(LUGARES)
    .ringColor(() => (t) => `rgba(74, 222, 128, ${1 - t})`)
    .ringMaxRadius(4)
    .ringPropagationSpeed(2)
    .ringRepeatPeriod(1400)
    // Bolinha clicável com o nome do lugar
    .htmlElementsData(LUGARES)
    .htmlElement((lugar) => criarPonto(lugar, perguntar));

  // Começa mostrando o Brasil
  globo.pointOfView({ lat: -12, lng: -55, altitude: 2.2 });

  // Gira sozinho, mas para enquanto o mouse está em cima (fica mais fácil clicar)
  const controles = globo.controls();
  const podeGirar = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  controles.autoRotate = podeGirar;
  controles.autoRotateSpeed = 0.6;
  controles.enableZoom = false; // a rodinha do mouse continua rolando a página
  elemento.addEventListener("mouseenter", () => (controles.autoRotate = false));
  elemento.addEventListener("mouseleave", () => (controles.autoRotate = podeGirar));

  // No celular, o dedo rola a página em vez de girar o globo
  if (window.matchMedia("(pointer: coarse)").matches) {
    controles.enableRotate = false;
    controles.domElement.style.touchAction = "auto";
  }

  // Mantém o globo do tamanho do espaço dele, mesmo quando a janela muda de tamanho
  const ajustarTamanho = () => globo.width(elemento.clientWidth).height(elemento.clientHeight);
  ajustarTamanho();
  new ResizeObserver(ajustarTamanho).observe(elemento);
}
