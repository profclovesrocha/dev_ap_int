-- Execute uma vez na conexão administrativa que contém a tabela original.
SET SESSION sql_mode = CONCAT_WS(',', NULLIF(@@SESSION.sql_mode, ''), 'ANSI');

-- As permissões por coluna precisam acompanhar os novos nomes.
REVOKE SELECT (request_id, name, place, neighborhood, phone, address)
ON bateria_limpa.suggestions
FROM 'bateria_formulario'@'127.0.0.1';

ALTER TABLE bateria_limpa.suggestions
    DROP CHECK ck_suggestions_status,
    RENAME COLUMN request_id TO solicitacao_id,
    RENAME COLUMN name TO nome,
    RENAME COLUMN place TO local_sugerido,
    RENAME COLUMN neighborhood TO bairro,
    RENAME COLUMN phone TO telefone,
    RENAME COLUMN address TO endereco,
    RENAME COLUMN status TO situacao,
    RENAME COLUMN created_at TO criado_em,
    ADD CONSTRAINT ck_suggestions_situacao
        CHECK (situacao IN ('pending', 'approved', 'rejected'));

GRANT SELECT (solicitacao_id, nome, local_sugerido, bairro, telefone, endereco)
ON bateria_limpa.suggestions
TO 'bateria_formulario'@'127.0.0.1';
