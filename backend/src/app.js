// Importa o framework express

import express from "express";

// Importa o middleware responsável pela 
// configuração dos cabeçalhos cors
import cors from "cors";

// Importa as rotas relacionadas aos alunos
import alunoRoutes from "./routes/aluno-routes.js";

// Cria a aplicação express

// app será objeto principal de configuração de nossa
// api
const app = express();

// Configura o CORS
app.use(
    cors({
        // Restrigir posteriormente ao netlify
        origin: "*",

        // METODOS HTTP AUTORIZADOS
        methods: [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS"
        ],
        allowedHeaders: [
            "Content-Type",
            "Authorization"
        ]
    })
);

// Middleware responsável por interpretar 
// corpos de requisição no formato JSON

// O express transformará o JSON em um objeto
// e disponibilizará o resultado em req.body
app.use(express.json());

// Rota responsável por verificar se a API esta funcionando
app.get("/api/health", (req, res) => {
    
    // res.status(200) define o status HTTP

    // json() converte o objeto para JSON
    // e finaliza a respota
    return res.status(200).json({
        status: "ok",
        mensagem: "Servidor Express funcionando."
    }); 
});

// Registra as rotas dos alunos

// Todas as rotas existentes em alunoRoutes
// receberão o prefixo /api/alunos.
app.use("/api/alunos", alunoRoutes);

// Middleware executado quando nenhuma rota
// anterior corresponde à requisição.
app.use((req, res) => {
    return res.status(404).json({
        sucesso: false,
        mensagem: "Rota não encontrada."
    });
});

// Middleware global para tratamento de erros
// Possui quatro parâmetros

// erro, req, res e next.
app.use((erro, req, res, next) => {
    
    // express.json() gera o tipo 
    // entity.parse.failed quando recebe
    // um JSON inválido.
    if (erro.type === "entity.parse.failed") {
        return res.status(400).json ({
            sucesso: false,
            mensagem:
            "O corpo da requisição constém um JSON inválido."
        });
    }

    // Proteção adicional para uma tentaiva
    // de inserir um valor duplicado em um campo unique do mysql
    if(erro.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            sucesso: false,
            mensagem:
                "Já existe um aluno com esse RA"
        });
    }

    // Registra os detalhes no terminal.
    console.error("Erro interno do servidor:", erro);

    // Envia uma mensagem genérica ao cliente.
    return res.status(500).json({
        sucesso: false,
        mensagem: "Erro interno do servidor."
    });
});

// Exporta a aplicação para o server.js
export default app;