// Importa o Express para criar um Router.
import express from "express";

// Importa o controller de alunos
import AlunoController from "../controller/aluno-controller.js";

// Cria um roteador específico para alunos.
//(Pequeno módulo de rotas)

const router = express.Router();

// Rota de listagem

// Como o Router será registrado no caminho
// /api/alunos, esta rota apresentará

// GET /api/alunos

router.get(
    "/",
    AlunoController.listar
);

// Consulta um aluno pelo id
router.get(
    "/:id",
    AlunoController.buscarPorId
);

// Rota de cadastro.

// Esta rota apresentará:

// POST /api/alunos
router.post(
    "/",
    AlunoController.cadastrar
);

// PUT /api/alunos

// atualiza todos os campos editaveis do aluno
router.put(
    "/:id",
    AlunoController.atualizar
);

// DELETE /api/alunos/:id

// Exclui um aluno.
router.delete(
    "/:id",
    AlunoController.remover
);

// Exporta o Router para o app.js.
export default router;

