// ===================================================
// login.js: login simples com e-mail e senha
// e redirecionamento para a página inicial do pet shop.
// ===================================================

const formLogin = document.getElementById("formLogin");
const erroLogin = document.getElementById("erroLogin");

function gravarSessaoAtiva(sessao) {
  try {
    localStorage.setItem("pa_sessao", JSON.stringify(sessao));
  } catch (e) {
    /* sem storage */
  }
}

formLogin.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  erroLogin.textContent = "";

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const senha = document.getElementById("loginSenha").value;

  if (!email || !email.includes("@")) {
    erroLogin.textContent = "Informe um e-mail válido.";
    return;
  }

  if (!senha || senha.length < 6) {
    erroLogin.textContent = "Informe sua senha (mínimo de 6 caracteres).";
    return;
  }

  try {
    const resposta = await fetch(`${API}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha })
    });
    const resultado = await resposta.json();
    if (!resposta.ok) {
      erroLogin.textContent = resultado.erro || "E-mail ou senha incorretos.";
      return;
    }

    gravarSessaoAtiva({
      id: resultado.usuario.id,
      nome: resultado.usuario.nome,
      email: resultado.usuario.email,
      logado: true
    });
  } catch (e) {
    erroLogin.textContent = "Servidor indisponível. Verifique se o app.py está rodando.";
    return;
  }

  mostrarAviso("Login realizado com sucesso!");
  setTimeout(() => {
    window.location.href = "pagina-inicial.html";
  }, 350);
});