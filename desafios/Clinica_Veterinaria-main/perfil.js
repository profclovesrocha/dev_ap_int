// ===================================================
// perfil.js: exibe o estado da conta e permite ao
// usuário logado preencher ou atualizar seus dados no banco.
// ===================================================

const statusContaEl = document.getElementById("statusConta");
const btnSairConta = document.getElementById("btnSairConta");
const linkEntrar = document.getElementById("linkEntrar");
const linkCadastro = document.getElementById("linkCadastro");
const formPerfil = document.getElementById("formPerfil");
const erroPerfil = document.getElementById("erroPerfil");

function lerSessao() {
  try {
    return JSON.parse(localStorage.getItem("pa_sessao")) || null;
  } catch (e) {
    return null;
  }
}

function gravarSessao(sessao) {
  try {
    localStorage.setItem("pa_sessao", JSON.stringify(sessao));
  } catch (e) {
    /* sem storage */
  }
}

function preencherFormulario(usuario) {
  document.getElementById("perfNome").value = usuario.nome || "";
  document.getElementById("perfEmail").value = usuario.email || "";
  document.getElementById("perfNascimento").value = usuario.nascimento || "";
  document.getElementById("perfTelefone").value = usuario.telefone || "";
  document.getElementById("perfCep").value = usuario.cep || "";
  document.getElementById("perfEndereco").value = usuario.endereco || "";
  document.getElementById("perfPetNome").value = usuario.petNome || "";
  document.getElementById("perfPetPorte").value = usuario.petPorte || "";
}

async function carregarDadosPerfil(sessao) {
  if (!sessao || !sessao.id) return;
  try {
    const resposta = await fetch(`${API}/api/perfil/${sessao.id}`);
    if (!resposta.ok) return;
    const { usuario } = await resposta.json();
    preencherFormulario(usuario);
  } catch (e) {
    erroPerfil.textContent = "Não foi possível carregar os dados do perfil.";
  }
}

function atualizarTelaPerfil() {
  const sessao = lerSessao();
  if (sessao && sessao.logado) {
    statusContaEl.textContent = `Conectado como ${sessao.nome || sessao.email}.`;
    btnSairConta.hidden = false;
    linkEntrar.hidden = true;
    linkCadastro.hidden = true;
    formPerfil.hidden = false;
    document.getElementById("perfEmail").value = sessao.email || "";
    carregarDadosPerfil(sessao);
  } else {
    statusContaEl.textContent = "Você ainda não entrou em uma conta.";
    btnSairConta.hidden = true;
    linkEntrar.hidden = false;
    linkCadastro.hidden = false;
    formPerfil.hidden = true;
  }
}

formPerfil.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  erroPerfil.textContent = "";

  const sessao = lerSessao();
  if (!sessao || !sessao.id) {
    erroPerfil.textContent = "Faça login novamente para salvar seus dados.";
    return;
  }

  const dados = {
    nome: document.getElementById("perfNome").value.trim(),
    nascimento: document.getElementById("perfNascimento").value,
    telefone: document.getElementById("perfTelefone").value.trim(),
    cep: document.getElementById("perfCep").value.trim(),
    endereco: document.getElementById("perfEndereco").value.trim(),
    petNome: document.getElementById("perfPetNome").value.trim(),
    petPorte: document.getElementById("perfPetPorte").value
  };

  try {
    const resposta = await fetch(`${API}/api/perfil/${sessao.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });
    const resultado = await resposta.json();
    if (!resposta.ok) {
      erroPerfil.textContent = resultado.erro || "Não foi possível salvar os dados.";
      return;
    }

    gravarSessao({
      ...sessao,
      nome: resultado.usuario.nome
    });
    statusContaEl.textContent = `Conectado como ${resultado.usuario.nome || resultado.usuario.email}.`;
    mostrarAviso("Dados do perfil salvos!");
  } catch (e) {
    erroPerfil.textContent = "Servidor indisponível. Verifique se o app.py está rodando.";
  }
});

btnSairConta.addEventListener("click", () => {
  try {
    localStorage.removeItem("pa_sessao");
  } catch (e) {
    /* sem storage */
  }
  atualizarTelaPerfil();
  atualizarContadores();
  mostrarAviso("Você saiu da conta.");
});

atualizarTelaPerfil();
