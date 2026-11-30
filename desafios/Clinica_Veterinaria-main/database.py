# ===================================================
# database.py - conexão e estrutura do banco SQLite
# ===================================================

import os
import sqlite3
from contextlib import contextmanager

PASTA = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(PASTA, "petamigo.db")

PRODUTOS_INICIAIS = [
    ("Ração Premium Cães Adultos 10kg", 189.90, "🐕", 50),
    ("Ração Gatos Castrados 3kg", 79.90, "🐈", 50),
    ("Bolinha de Borracha", 14.90, "🎾", 50),
    ("Shampoo Neutro 500ml", 29.90, "🧼", 50),
    ("Petisco Ossinho (pacote)", 19.90, "🦴", 50),
    ("Caminha Macia Média", 119.90, "🛏️", 50),
]


def get_connection():
    """Abre uma conexão com o banco SQLite com Row factory e foreign keys ativas."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


@contextmanager
def get_db():
    """Context manager que faz commit automático ou rollback em caso de erro."""
    conn = get_connection()
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_db():
    """Cria as tabelas do banco caso ainda não existam e popula os produtos iniciais."""
    with get_db() as db:
        db.executescript(
            """
            CREATE TABLE IF NOT EXISTS usuarios (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL DEFAULT '',
                email TEXT UNIQUE NOT NULL,
                senha_hash TEXT NOT NULL,
                nascimento TEXT NOT NULL DEFAULT '',
                telefone TEXT NOT NULL DEFAULT '',
                cep TEXT NOT NULL DEFAULT '',
                endereco TEXT NOT NULL DEFAULT '',
                pet_nome TEXT NOT NULL DEFAULT '',
                pet_porte TEXT NOT NULL DEFAULT '',
                criado_em TEXT NOT NULL DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS produtos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                preco REAL NOT NULL,
                emoji TEXT NOT NULL,
                estoque INTEGER NOT NULL DEFAULT 50
            );

            CREATE TABLE IF NOT EXISTS agendamentos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                usuario_id INTEGER,
                servico TEXT NOT NULL,
                tutor TEXT NOT NULL,
                animal TEXT NOT NULL,
                raca TEXT NOT NULL,
                peso REAL NOT NULL,
                telefone TEXT NOT NULL,
                data TEXT NOT NULL,
                horario TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'confirmado',
                criado_em TEXT NOT NULL DEFAULT (datetime('now')),
                FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
            );

            CREATE TABLE IF NOT EXISTS pedidos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                codigo TEXT UNIQUE NOT NULL,
                usuario_id INTEGER,
                forma_pagamento TEXT NOT NULL,
                total REAL NOT NULL,
                status TEXT NOT NULL DEFAULT 'registrado',
                criado_em TEXT NOT NULL DEFAULT (datetime('now')),
                FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
            );

            CREATE TABLE IF NOT EXISTS pedido_itens (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                pedido_id INTEGER NOT NULL,
                produto_id INTEGER NOT NULL,
                quantidade INTEGER NOT NULL,
                preco_unitario REAL NOT NULL,
                FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
                FOREIGN KEY (produto_id) REFERENCES produtos(id)
            );
            """
        )

        total_produtos = db.execute("SELECT COUNT(*) FROM produtos").fetchone()[0]
        if total_produtos == 0:
            db.executemany(
                "INSERT INTO produtos (nome, preco, emoji, estoque) VALUES (?, ?, ?, ?)",
                PRODUTOS_INICIAIS,
            )

