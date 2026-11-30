// ===================================================
// cadastro.js: cadastro rápido com e-mail, senha e
// confirmação de senha, salvando no banco SQLite.
// ===================================================

const formCadastro = document.getElementById("formCadastro");
const erroCadastro = document.getElementById("erroCadastro");

formCadastro.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  erroCadastro.textContent = "";

  const email = document.getElementById("cadEmail").value.trim().toLowerCase();
  const senha = document.getElementById("cadSenha").value;
  const confirmarSenha = document.getElementById("cadConfirmarSenha").value;

  if (!email || !email.includes("@")) {
    erroCadastro.textContent = "Informe um e-mail válido.";
    return;
  }

  if (!senha || senha.length < 6) {
    erroCadastro.textContent = "Crie uma senha com pelo menos 6 caracteres.";
    return;
  }

  if (senha !== confirmarSenha) {
    erroCadastro.textContent = "As senhas não coincidem.";
    return;
  }

  try {
    const resposta = await fetch(`${API}/api/cadastro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha, confirmarSenha })
    });
    const resultado = await resposta.json();
    if (!resposta.ok) {
      erroCadastro.textContent = resultado.erro || "Não foi possível concluir o cadastro.";
      return;
    }

    localStorage.setItem("pa_sessao", JSON.stringify({
      id: resultado.usuario.id,
      nome: resultado.usuario.nome,
      email: resultado.usuario.email,
      logado: true
    }));
  } catch (e) {
    erroCadastro.textContent = "Servidor indisponível. Verifique se o app.py está rodando.";
    return;
  }

  mostrarAviso("Cadastro concluído! Complete seu perfil quando quiser.");
  setTimeout(() => {
    window.location.href = "pagina-inicial.html";
  }, 400);
});
