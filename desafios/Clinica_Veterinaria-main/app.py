# ===================================================
# app.py - servidor do PetAmigo Petshop (Flask)
# Faz 2 coisas:
#   1) entrega as páginas do site (HTML, CSS e JS) para o navegador
#   2) é o "cérebro" do chatbot: recebe a mensagem e devolve a resposta (/chat)
# ===================================================

import os
import secrets
import sqlite3
from flask import Flask, jsonify, request, send_from_directory, abort
from werkzeug.security import generate_password_hash, check_password_hash

from database import get_db, init_db

app = Flask(__name__)

# Garante que o banco SQLite e as tabelas existam ao iniciar o servidor
init_db()

# PASTA = pasta onde está este arquivo (onde ficam os arquivos do site)
PASTA = os.path.dirname(os.path.abspath(__file__))

# Só estes tipos de arquivo podem ser baixados pelo navegador (o app.py fica protegido)
EXTENSOES_PERMITIDAS = (".html", ".css", ".js")


# Libera o acesso mesmo se a página for aberta de outro jeito (Live Server, arquivo direto etc.)
@app.after_request
def liberar_acesso(resposta):
    resposta.headers["Access-Control-Allow-Origin"] = "*"
    resposta.headers["Access-Control-Allow-Headers"] = "Content-Type"
    resposta.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    return resposta


# ===================================================
# RESPOSTAS DO BOT: palavras-chave e respostas
# ===================================================
RESPOSTAS = [
    {"palavras": ["banho", "tosa"],
     "texto": "Fazemos banho e tosa de segunda a sábado.\nBanho a partir de R$ 40 e tosa a partir de R$ 60. Você pode agendar pelo menu, em Agendamentos."},
    {"palavras": ["horario", "horário", "aberto", "funciona"],
     "texto": "Abrimos de segunda a sexta, das 8h às 19h, e aos sábados, das 8h às 16h."},
    {"palavras": ["vacina", "vermifugo", "vermífugo"],
     "texto": "Aplicamos vacinas V8, V10 e antirrábica. Traga a carteirinha do seu pet para atualizarmos."},
    {"palavras": ["racao", "ração", "comida"],
     "texto": "Temos ração para cães e gatos, filhotes e adultos. Dá uma olhada nos mais vendidos aqui no site ou me diga a espécie e a idade do seu pet."},
    {"palavras": ["mapa", "perto", "onde fica", "localização", "localizacao", "endereço", "endereco"],
     "texto": "Para ver pet shops perto de você, abra o menu ☰ e clique em Pet shops perto de mim."},
    {"palavras": ["oi", "olá", "ola", "bom dia", "boa tarde", "boa noite"],
     "texto": "Oi! Eu sou a Bia, do PetAmigo. Posso ajudar com banho e tosa, vacinas, ração e horários."},
]
RESPOSTA_PADRAO = "Não entendi muito bem. Você pode perguntar sobre banho e tosa, horários, vacinas ou ração."


def buscar_resposta(mensagem):
    """Procura qual resposta combina com a mensagem do cliente."""
    texto = mensagem.lower()
    for item in RESPOSTAS:
        for palavra in item["palavras"]:
            if palavra in texto:
                return item["texto"]
    return RESPOSTA_PADRAO


# ===================================================
# ROTAS (os "endereços" do site)
# ===================================================
@app.route("/")
def pagina_inicial():
    return send_from_directory(PASTA, "pagina-inicial.html")


@app.route("/<nome>")
def arquivo(nome):
    # entrega pagina-inicial.html, comum.css, mapa.js etc.
    if nome == "favicon.ico":
        abort(404)                       # o navegador sempre pede o ícone da aba; não temos, e tudo bem
    if not nome.endswith(EXTENSOES_PERMITIDAS) or not os.path.isfile(os.path.join(PASTA, nome)):
        # ajuda a achar o problema: mostra onde o Flask procurou e o que existe lá
        print(f"[AVISO] Não encontrei '{nome}' na pasta: {PASTA}")
        print("        Arquivos que existem nessa pasta:", sorted(os.listdir(PASTA)))
        abort(404)
    return send_from_directory(PASTA, nome)


@app.route("/chat", methods=["POST"])
def chat():
    dados = request.get_json(silent=True) or {}
    return jsonify({"resposta": buscar_resposta(dados.get("mensagem", ""))})


# ===================================================
# ROTAS DA API (Banco de Dados SQLite)
# ===================================================
@app.route("/api/produtos", methods=["GET"])
def listar_produtos():
    with get_db() as db:
        rows = db.execute(
            "SELECT id, nome, preco, emoji, estoque FROM produtos ORDER BY id"
        ).fetchall()
    return jsonify([dict(row) for row in rows])


@app.route("/api/cadastro", methods=["POST"])
def cadastrar_usuario():
    dados = request.get_json(silent=True) or {}
    nome = str(dados.get("nome", "")).strip()
    email = str(dados.get("email", "")).strip().lower()
    senha = str(dados.get("senha", ""))
    confirmar_senha = dados.get("confirmarSenha")
    nascimento = str(dados.get("nascimento", "")).strip()
    telefone = str(dados.get("telefone", "")).strip()
    cep = str(dados.get("cep", "")).strip()
    endereco = str(dados.get("endereco", "")).strip()
    pet_nome = str(dados.get("petNome", "")).strip()
    pet_porte = str(dados.get("petPorte", "")).strip()

    if "@" not in email or len(senha) < 6:
        return jsonify({"erro": "Informe um e-mail válido e senha com pelo menos 6 caracteres."}), 400
    if confirmar_senha is not None and senha != str(confirmar_senha):
        return jsonify({"erro": "As senhas não coincidem."}), 400

    senha_hash = generate_password_hash(senha)
    try:
        with get_db() as db:
            cursor = db.execute(
                """
                INSERT INTO usuarios (nome, email, senha_hash, nascimento, telefone, cep, endereco, pet_nome, pet_porte)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (nome, email, senha_hash, nascimento, telefone, cep, endereco, pet_nome, pet_porte),
            )
            usuario_id = cursor.lastrowid
    except sqlite3.IntegrityError:
        return jsonify({"erro": "Já existe uma conta cadastrada com este e-mail."}), 409

    return jsonify({"usuario": {"id": usuario_id, "nome": nome, "email": email}}), 201


@app.route("/api/perfil/<int:usuario_id>", methods=["GET"])
def obter_perfil(usuario_id):
    with get_db() as db:
        usuario = db.execute(
            """
            SELECT id, nome, email, nascimento, telefone, cep, endereco,
                   pet_nome AS petNome, pet_porte AS petPorte, criado_em AS criadoEm
            FROM usuarios
            WHERE id = ?
            """,
            (usuario_id,),
        ).fetchone()

    if not usuario:
        return jsonify({"erro": "Usuário não encontrado."}), 404
    return jsonify({"usuario": dict(usuario)})


@app.route("/api/perfil/<int:usuario_id>", methods=["PUT"])
def atualizar_perfil(usuario_id):
    dados = request.get_json(silent=True) or {}
    nome = str(dados.get("nome", "")).strip()
    nascimento = str(dados.get("nascimento", "")).strip()
    telefone = str(dados.get("telefone", "")).strip()
    cep = str(dados.get("cep", "")).strip()
    endereco = str(dados.get("endereco", "")).strip()
    pet_nome = str(dados.get("petNome", "")).strip()
    pet_porte = str(dados.get("petPorte", "")).strip()

    with get_db() as db:
        existe = db.execute("SELECT id FROM usuarios WHERE id = ?", (usuario_id,)).fetchone()
        if not existe:
            return jsonify({"erro": "Usuário não encontrado."}), 404

        db.execute(
            """
            UPDATE usuarios
            SET nome = ?, nascimento = ?, telefone = ?, cep = ?, endereco = ?, pet_nome = ?, pet_porte = ?
            WHERE id = ?
            """,
            (nome, nascimento, telefone, cep, endereco, pet_nome, pet_porte, usuario_id),
        )
        usuario = db.execute(
            """
            SELECT id, nome, email, nascimento, telefone, cep, endereco,
                   pet_nome AS petNome, pet_porte AS petPorte, criado_em AS criadoEm
            FROM usuarios
            WHERE id = ?
            """,
            (usuario_id,),
        ).fetchone()

    return jsonify({"usuario": dict(usuario)})


@app.route("/api/login", methods=["POST"])
def login_usuario():
    dados = request.get_json(silent=True) or {}
    email = str(dados.get("email", "")).strip().lower()
    senha = str(dados.get("senha", ""))

    if "@" not in email or len(senha) < 6:
        return jsonify({"erro": "Informe e-mail e senha válidos."}), 400

    with get_db() as db:
        usuario = db.execute(
            "SELECT id, nome, email, senha_hash FROM usuarios WHERE email = ?",
            (email,),
        ).fetchone()

    if not usuario or not check_password_hash(usuario["senha_hash"], senha):
        return jsonify({"erro": "E-mail ou senha incorretos."}), 401

    return jsonify(
        {
            "usuario": {
                "id": usuario["id"],
                "nome": usuario["nome"],
                "email": usuario["email"],
            }
        }
    )


@app.route("/api/agendamentos", methods=["GET"])
def listar_agendamentos():
    usuario_id = request.args.get("usuario_id", type=int)
    with get_db() as db:
        if usuario_id:
            rows = db.execute(
                "SELECT * FROM agendamentos WHERE usuario_id = ? ORDER BY id DESC",
                (usuario_id,),
            ).fetchall()
        else:
            rows = db.execute(
                "SELECT * FROM agendamentos ORDER BY id DESC"
            ).fetchall()
    return jsonify([dict(row) for row in rows])


@app.route("/api/agendamentos", methods=["POST"])
def criar_agendamento():
    dados = request.get_json(silent=True) or {}
    servico = str(dados.get("servico", "")).strip()
    tutor = str(dados.get("tutor", "")).strip()
    animal = str(dados.get("animal", "")).strip()
    raca = str(dados.get("raca", "")).strip()
    telefone = str(dados.get("telefone", "")).strip()
    data = str(dados.get("data", "")).strip()
    horario = str(dados.get("horario", "")).strip()
    usuario_id = dados.get("usuario_id")

    try:
        peso = float(str(dados.get("peso", "")).replace(",", "."))
    except ValueError:
        return jsonify({"erro": "Peso inválido."}), 400

    if not all([servico, tutor, animal, raca, telefone, data, horario]) or not (0.1 <= peso <= 100):
        return jsonify({"erro": "Preencha todos os campos do agendamento corretamente."}), 400

    with get_db() as db:
        if usuario_id is not None:
            existe = db.execute("SELECT id FROM usuarios WHERE id = ?", (usuario_id,)).fetchone()
            if not existe:
                usuario_id = None

        cursor = db.execute(
            """
            INSERT INTO agendamentos (usuario_id, servico, tutor, animal, raca, peso, telefone, data, horario)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (usuario_id, servico, tutor, animal, raca, peso, telefone, data, horario),
        )
        agendamento = db.execute(
            "SELECT * FROM agendamentos WHERE id = ?", (cursor.lastrowid,)
        ).fetchone()

    return jsonify({"agendamento": dict(agendamento)}), 201


@app.route("/api/pedidos", methods=["GET"])
def listar_pedidos():
    usuario_id = request.args.get("usuario_id", type=int)
    with get_db() as db:
        if usuario_id:
            pedidos = db.execute(
                "SELECT * FROM pedidos WHERE usuario_id = ? ORDER BY id DESC",
                (usuario_id,),
            ).fetchall()
        else:
            pedidos = db.execute("SELECT * FROM pedidos ORDER BY id DESC").fetchall()

        resultado = []
        for pedido in pedidos:
            itens = db.execute(
                """
                SELECT pi.produto_id, p.nome, pi.quantidade, pi.preco_unitario
                FROM pedido_itens pi
                JOIN produtos p ON p.id = pi.produto_id
                WHERE pi.pedido_id = ?
                """,
                (pedido["id"],),
            ).fetchall()
            item_dict = dict(pedido)
            item_dict["itens"] = [dict(i) for i in itens]
            resultado.append(item_dict)

    return jsonify(resultado)


@app.route("/api/pedidos", methods=["POST"])
def criar_pedido():
    dados = request.get_json(silent=True) or {}
    forma_pagamento = str(dados.get("formaPagamento", "")).strip()
    itens = dados.get("itens", [])
    usuario_id = dados.get("usuario_id")

    if not forma_pagamento or not isinstance(itens, list) or len(itens) == 0:
        return jsonify({"erro": "Informe a forma de pagamento e pelo menos um item."}), 400

    with get_db() as db:
        if usuario_id is not None:
            existe = db.execute("SELECT id FROM usuarios WHERE id = ?", (usuario_id,)).fetchone()
            if not existe:
                usuario_id = None

        itens_validados = []
        total = 0.0
        for item in itens:
            try:
                prod_id = int(item.get("id"))
                qtd = int(item.get("quantidade", 0))
            except (TypeError, ValueError):
                return jsonify({"erro": "Item de pedido inválido."}), 400

            if qtd <= 0:
                return jsonify({"erro": "Quantidade deve ser maior que zero."}), 400

            produto = db.execute(
                "SELECT id, preco FROM produtos WHERE id = ?", (prod_id,)
            ).fetchone()
            if not produto:
                return jsonify({"erro": f"Produto {prod_id} não encontrado."}), 404

            total += produto["preco"] * qtd
            itens_validados.append((produto["id"], qtd, produto["preco"]))

        codigo = "PA-" + secrets.token_hex(3).upper()
        cursor = db.execute(
            """
            INSERT INTO pedidos (codigo, usuario_id, forma_pagamento, total)
            VALUES (?, ?, ?, ?)
            """,
            (codigo, usuario_id, forma_pagamento, round(total, 2)),
        )
        pedido_id = cursor.lastrowid
        db.executemany(
            """
            INSERT INTO pedido_itens (pedido_id, produto_id, quantidade, preco_unitario)
            VALUES (?, ?, ?, ?)
            """,
            [(pedido_id, prod_id, qtd, preco) for prod_id, qtd, preco in itens_validados],
        )
        pedido = db.execute("SELECT * FROM pedidos WHERE id = ?", (pedido_id,)).fetchone()

    return jsonify({"pedido": dict(pedido)}), 201


if __name__ == "__main__":
    app.run(debug=True)