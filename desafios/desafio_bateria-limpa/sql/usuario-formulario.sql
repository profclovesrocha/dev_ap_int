-- Execute depois de suggestions.sql, usando a conexão administrativa.
-- O MySQL mostra a senha gerada. Use-a em MYSQL_PASSWORD no arquivo .env.
CREATE USER 'bateria_formulario'@'127.0.0.1' IDENTIFIED BY RANDOM PASSWORD;

GRANT INSERT,
    SELECT (solicitacao_id, nome, email, local_sugerido, bairro, telefone, endereco)
ON bateria_limpa.suggestions
TO 'bateria_formulario'@'127.0.0.1';
