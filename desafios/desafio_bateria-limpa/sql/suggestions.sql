-- Prepare o schema em uma conexão administrativa do MySQL Workbench.
SET SESSION sql_mode = CONCAT_WS(',', NULLIF(@@SESSION.sql_mode, ''), 'ANSI');
CREATE SCHEMA IF NOT EXISTS bateria_limpa DEFAULT CHARACTER SET utf8mb4;
USE bateria_limpa;

-- Uma linha representa um envio do formulário Sugerir ponto.
CREATE TABLE suggestions (
    solicitacao_id CHAR(36) NOT NULL,
    nome VARCHAR(120) NOT NULL,
    email VARCHAR(254) NOT NULL,
    local_sugerido VARCHAR(160) NOT NULL,
    bairro VARCHAR(100) NOT NULL,
    telefone VARCHAR(11) NOT NULL,
    endereco VARCHAR(250) NOT NULL,
    situacao VARCHAR(8) DEFAULT 'pending' NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_suggestions PRIMARY KEY (solicitacao_id),
    CONSTRAINT ck_suggestions_situacao
        CHECK (situacao IN ('pending', 'approved', 'rejected'))
) ENGINE = InnoDB;
