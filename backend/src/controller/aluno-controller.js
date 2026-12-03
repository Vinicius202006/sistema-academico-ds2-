// Importa o model repsonsável pelos dados
// e regras relacionadas aos alunos

import AlunoModel from "../model/aluno-model.js";

// Cria o aluno controller do backend
const AlunoController = {

// Lista todos os alunos cadastrados,
// esta função será executada quando o servidor 
// receber GET /api/alunos.
listar(req, res) {
    
    // Solicita os dados ao model
    const alunos = AlunoModel.listar();

    // Envia uma mensagem com status 200

    // Status 200 significa que a requisição
    // foi processada com sucesso
    return res.status(200).json({
        total: alunos.length,
        dados: alunos
    });
},

// Consulta um aluno pelo ID

// GET /api/alunos/:id

buscarPorId(req, res) {
    // Recupera o ID enviado na URL
    const id = req.params.id;

    // Solicita a consulta ao model
    const resultado =
        AlunoModel.buscarPorId(id);

    // Trata o aluno não encontrado
    if (!resultado.sucesso) {
        return res
        .status(resultado.status)
        .json({
            sucesso: false,
            mensagem: resultado.mensagem
        });
    }
    // Envia o aluno encontrado
    return res.status(200).json({
        sucesso: true,
        dados: resultado.aluno
    });
},

// Cadastra um novo aluno

// Endpoint:
// POST /api/alunos
cadastrar(req, res) {
        // Aguarda a leitura e conversão do JSON
        // recebido na requisição
        const dados = req.body;

        // Encaminha os dados para o model.
        const resultado = AlunoModel.cadastrar(dados);

        // Verifica se o model encontrou algum 
        // problema de validação
        if (!resultado.sucesso) {
            return res
            .status(resultado.status)
            .json({
                sucesso: false,
                mensagem: resultado.mensagem
            });
        }

        return res.status(201).json({
            sucesso: true,
            mensagem: "Aluno cadastrado com sucesso.",
            dados: resultado.aluno
        });
    },
    
    // Atualiza um aluno

    // PUT /api/alunos/:id
    atualizar(req, res) {
        // O id vem da url
        const id = req.params.id;

        // Os novos dados vem do corpo JSON
        const dados = req.body;

        // Solicita a atualização do Model
        const resultado =
            AlunoModel.atualizar(id, dados);

        if (!resultado.sucesso) {
            return res
                .status(resultado.status)
                .json({
                    sucesso: false,
                    mensagem: resultado.mensagem
                });
        }
        return res.status(200).json({
            sucesso: true,
            mensagem: "Aluno atualizado com sucesso.",
            dados: resultado.aluno
        });
    },

    // Exclui um aluno
    
    // DELETE /api/alunos/:id
    remover(req, res) {
        // Recupera ID informado na url
        const id = req.params.id;

        // Solicita exclusão ao model.
        const resultado = 
            AlunoModel.remover(id);

        if(!resultado.sucesso) {
            return res
            .status(resultado.status)
            .json({
                sucesso: false,
                mensagem: resultado.mensagem
            });
        }
    
        return res.status(200).json({
            sucesso: true,
            mensagem: "Aluno excluído com sucesso.",
            dados: resultado.aluno
        });
    }
};

// Exporta o controller para que ele seja
// utilizado pelo arquivo de rotas
export default AlunoController;