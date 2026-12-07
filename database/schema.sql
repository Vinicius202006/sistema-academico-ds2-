-- Cria o banco de dados caso não exista

CREATE DATABASE IF NOT EXISTS sistema_academico
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

-- Seleciona o banco que será utilizado
USE sistema_academico;

-- Cria a tabela de alunos
CREATE TABLE IF NOT EXISTS alunos (
    
    -- Indetificado númerico
    -- gerado automaticamente pelo mySQL
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,

    -- REGISTRO ACADEMICO
    -- UNIQUE IMPEDE A REPETIÇÃO DO RA
    ra VARCHAR(20) NOT NULL UNIQUE,

    -- DADOS DO ALUNO
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    curso VARCHAR(100) NOT NULL,
    turma VARCHAR(50) NOT NULL,

    -- BOOLEAN PARA SITUAÇÃO
    ativo BOOLEAN NOT NULL DEFAULT TRUE,

    -- DATAS de criação e atualização
    criado_em TIMESTAMP
    NOT NULL
    DEFAULT CURRENT_TIMESTAMP,

    atualizado_em TIMESTAMP
    NOT NULL
    DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,

    -- Define o ID como chave primária
    PRIMARY KEY (id)
);