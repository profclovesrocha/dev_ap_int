import os
import re
import unicodedata
from pathlib import Path
from uuid import UUID

import pymysql
from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from pymysql.constants.ER import DUP_ENTRY

load_dotenv(Path(__file__).with_name('.env'))

app = Flask(__name__)
CORS(app, resources={
    r"/chat": {"origins": "*"},
    r"/api/suggestions": {"origins": [
        "https://richarlysonlucas-tech.github.io",
        r"^http://(?:localhost|127\.0\.0\.1)(?::\d+)?$",
    ]},
})

SUGGESTION_FIELDS = {
    "name": (3, 120),
    "email": (3, 254),
    "place": (3, 160),
    "neighborhood": (3, 100),
    "phone": (10, 20),
    "address": (8, 250),
}

REGRAS = {
    r"\b(oi|ola|bom|boa|chat|dia)": "Olá! Sou o assistente do BateriaLimpa. Como posso ajudar?",
    r"\b(onde|ponto|loca|endere|olinda)": "Temos pontos de coleta em Olinda: Patteo (Casa Caiada), Ecoestação Peixinhos e Varadouro.",
    r"\b(cust|grat|pagar|quanto|caro)": "Não. O descarte nos pontos indicados é totalmente gratuito!",
    r"\b(dados|apagar|backup|salv)": "Basta somente fazer um backup dos dados e, posteriormente, restaurar o aparelho eletrônico para as configurações de fábrica antes de entregar.",
    r"\b(obrigad|vale|xa|tchau|tamo|junto)": "Por nada! Até mais!"
}

def remover_acentos(texto):
    return ''.join(
        c for c in unicodedata.normalize('NFD', texto)
        if unicodedata.category(c) != 'Mn'
    )

def responder(entrada):
    entrada = remover_acentos(entrada.lower())
    for padrao, resposta in REGRAS.items():
        if re.search(padrao, entrada):
            return resposta
    return "Pergunte sobre endereços de entrega, custos de descarte e dados do aparelho. Desculpe o meu entendimento!"

@app.route('/chat', methods=['POST', 'OPTIONS'])
def chat():
    if request.method == 'OPTIONS':
        return '', 200
    dados = request.get_json()
    mensagem_usuario = dados.get('mensagem', '')
    resposta_bot = responder(mensagem_usuario)
    return jsonify({'resposta': resposta_bot})


@app.get('/')
@app.get('/index.html')
@app.get('/index.css', defaults={'filename': 'index.css'})
@app.get('/main.js', defaults={'filename': 'main.js'})
def site(filename='index.html'):
    return send_from_directory(app.root_path, filename)


def connect_suggestions_db():
    host = os.environ.get('MYSQL_HOST', '127.0.0.1')
    port = int(os.environ.get('MYSQL_PORT', '3306'))
    password = os.environ.get('MYSQL_PASSWORD')
    if (
        (host, port) == ('127.0.0.1', 3308)
        and os.environ.get('MYSQL_ALLOW_PASSWORDLESS_LOCAL') == '1'
    ):
        password = ''
    elif not password:
        raise ValueError('Configure MYSQL_PASSWORD para a conexão MySQL.')

    ssl_ca = os.environ.get('MYSQL_SSL_CA')
    return pymysql.connect(
        host=host,
        port=port,
        user=os.environ.get('MYSQL_USER', 'bateria_formulario'),
        password=password,
        database=os.environ.get('MYSQL_DATABASE', 'bateria_limpa'),
        charset='utf8mb4',
        init_command="SET SESSION sql_mode = CONCAT_WS(',', NULLIF(@@SESSION.sql_mode, ''), 'ANSI')",
        connect_timeout=5,
        read_timeout=10,
        write_timeout=10,
        ssl_ca=ssl_ca,
        ssl_verify_cert=bool(ssl_ca),
        ssl_verify_identity=bool(ssl_ca),
    )


@app.post('/api/suggestions')
def submit_suggestion():
    request.max_content_length = 8192
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error='invalid_json'), 400

    try:
        request_id = str(UUID(data.get('request_id', '')))
    except (TypeError, ValueError, AttributeError):
        return jsonify(error='invalid_request_id'), 400

    values = {}
    for field, (minimum, maximum) in SUGGESTION_FIELDS.items():
        value = data.get(field)
        if not isinstance(value, str):
            return jsonify(error='invalid_field', field=field), 400
        value = value.strip()
        if not minimum <= len(value) <= maximum or not value.isprintable():
            return jsonify(error='invalid_field', field=field), 400
        values[field] = value

    if not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+', values['email']):
        return jsonify(error='invalid_field', field='email'), 400
    if not re.fullmatch(r'[0-9\s()+-]+', values['phone']):
        return jsonify(error='invalid_field', field='phone'), 400
    values['phone'] = re.sub(r'[^0-9]', '', values['phone'])
    if len(values['phone']) not in (10, 11):
        return jsonify(error='invalid_field', field='phone'), 400

    stored_values = (
        values['name'], values['email'], values['place'],
        values['neighborhood'], values['phone'], values['address'],
    )
    try:
        with connect_suggestions_db() as database, database.cursor() as cursor:
            try:
                cursor.execute(
                    """
                    INSERT INTO suggestions (
                        solicitacao_id, nome, email, local_sugerido, bairro, telefone, endereco
                    )
                    VALUES (%s, %s, %s, %s, %s, %s, %s)
                    """,
                    (request_id, *stored_values),
                )
            except pymysql.err.IntegrityError as error:
                if error.args[0] != DUP_ENTRY:
                    raise
                database.rollback()
                cursor.execute(
                    """
                    SELECT nome, email, local_sugerido, bairro, telefone, endereco
                    FROM suggestions
                    WHERE solicitacao_id = %s
                    """,
                    (request_id,),
                )
                if cursor.fetchone() != stored_values:
                    return jsonify(error='request_id_conflict'), 409
                return jsonify(id=request_id), 200
            database.commit()
    except (KeyError, ValueError, OSError, pymysql.MySQLError):
        app.logger.exception('Falha ao salvar indicação de ponto de coleta.')
        return jsonify(error='storage_unavailable'), 503

    return jsonify(id=request_id), 201


if __name__ == '__main__':
    app.run()
