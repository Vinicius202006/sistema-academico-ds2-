const AlunoController = {
    // Armazena o ID do aluno que está sendo editado

    // null significa que o formulário está no modo de cadastro
    idEmEdicao: null,
    
    
    // Método que inicia o funcionamento da aplicação
    // Inicia o processo de cadastro
    // E se repetira enquanto o usuario quiser
    async iniciar() {
        
        // Solicita que a view localize os elementos html
        AlunoView.iniciar(); 

        //Entrega uma função pra view executar
        //Assim que o formulário for enviado
        AlunoView.configurarFormulario(
                AlunoController.salvar
        );

        // Configura o botão para limpar os campos do formulário
        AlunoView.configurarBotaoCancelar(
            AlunoController.cancelarEdicao
        );

        // Configura os botões da tabela
        AlunoView.configurarAcoesTabela(
            AlunoController.iniciarEdicao,
            AlunoController.excluir
        );

        // Informa que os dados estão sendo carregandos
        AlunoView.exibirMensagem(
            "Carregando alunos...",
            "informacao"
        );
        
        try {
            // Consulta os alunos existentes no servidor
            await AlunoController
                .atualizarVisualizacao();

            AlunoView.exibirMensagem(
                "Dados carregados com sucesso.",
                "sucesso"
            );
        } catch (erro) {
            AlunoView.exibirMensagem(
                erro.message,
                "erro"
            );
        }
    },

    // Executa o cadastro do aluno
    async salvar(evento) {
        // Evita o recarregamento da pagina
        evento.preventDefault();

        // Solciita a view os valores do formulario
        const dadosInformados = 
            AlunoView.lerDados();

        // Encaminha os dados para valida~~ao inciial
        const validacao = AlunoModel.validar(
            dadosInformados
        );
        
        // Interrompe o processo acso a validação do frontend encontre problema
        if(!validacao.sucesso) {
            AlunoView.exibirMensagem(
            validacao.mensagem,
            "erro"
        );
        return;
        }

        AlunoView.alterarEstadoFormulario(true);
        
        try{
            let resultado;

            // Se idEmEdicao for null, realizamos
            // um novo cadastro
            if (AlunoController.idEmEdicao === null) {
                AlunoView.exibirMensagem(
                    "Cadastrando aluno...",
                    "informacao"
                );
            resultado = 
                await AlunoService.cadastrar(
                    validacao.dados
                );
            } else {
                // Se existe um ID, atualizamos o aluno selecionado
                AlunoView.exibirMensagem(
                    "Atualizando aluno...",
                    "informacao"
                );

                resultado = 
                    await AlunoService.atualizar(
                        AlunoController.idEmEdicao,
                        validacao.dados
                    );
            }
            // Atualiza a tabela depois da operação
            await AlunoController
                .atualizarVisualizacao();

                // Limpa o modo de edição
                AlunoController.idEmEdicao = null;

                AlunoView.limparFormulario();
                AlunoView.alterarModoEdicao(false);

                // Mostra mensagem enviada pela api
                AlunoView.exibirMensagem(
                    resultado.mensagem,
                    "sucesso"
                );
        } catch (erro) {
            AlunoView.exibirMensagem(
                erro.message,
                "erro"
            );
        } finally {
            AlunoView.alterarEstadoFormulario(false);
        }
    },

    // Inicia a a edicao de um aluno
    async iniciarEdicao(id) {
        AlunoView.exibirMensagem(
            "Carregando dados do aluno...",
            "informacao"
        );
        try {
            // Consulta os dados completos na api

            // GET /api/alunos/:id
            const aluno = 
                await AlunoService.buscarPorId(id);

            // guarda o ID selecionado
            AlunoController.idEmEdicao = id;

            // preenche o formulário.
            AlunoView.preencherFormulario(aluno);

            // Coloca o formulário no modo de edição
            AlunoView.alterarModoEdicao(true);

            // Move a página até o formulário
            AlunoView.irParaFormulario();

            AlunoView.exibirMensagem(
                "Altere os dados e clique em atualizar aluno.",
                "informacao"
            );
        } catch (erro) {
            AlunoView.exibirMensagem(
                erro.message,
                "erro"
            );
        }
    },

    // Cancela edição atual
    cancelarEdicao(evento) {
        // o encadeamento opcional permite chamar
        // esse método mesmo sem receber um evento
        evento?.preventDefault();

        AlunoController.idEmEdicao = null
        
        AlunoView.limparFormulario();
        AlunoView.alterarModoEdicao(false);

        AlunoView.exibirMensagem(
            "Edição cancelada.",
            "informacao"
        );
    },
    // Excluir um aluno
    async excluir(id) {
        // Pergunta se o usuario deseja continuar
        const confirmou =
            AlunoView.ConfirmarExclusao();
        
        if (!confirmou) {
            return;
        }

        AlunoView.exibirMensagem(
            "Excluindo aluno...",
            "informacao"
        );

        try {
            // Executa DELETE /api/alunos/:id
            const resultado = 
                await AlunoService.remover(id);

            // Se o aluno excluido estava em edicao, cancelamos
            // o modo de edição
            if (
                AlunoController.idEmEdicao === id 
            ) {
                AlunoController.idEmEdicao === null;

                AlunoView.limparFormulario();
                AlunoView.alterarModoEdicao(false);
            }

            // Consulta novamente a lista
            await AlunoController
                .atualizarVisualizacao();

            AlunoView.exibirMensagem(
                resultado.mensagem,
                "sucesso"
            );
        } catch (erro) {
            AlunoView.exibirMensagem(
                erro.message,
                "erro"
            ); 
        }
    },

    // consulta a api e atualiza a tabela e o json
    async atualizarVisualizacao() {
        const alunos = 
            await AlunoService.listar();

        AlunoView.exibirLista(alunos);
        AlunoView.exibirJson(alunos);

    }
};
// Inicia a aplicacao
AlunoController.iniciar();

       