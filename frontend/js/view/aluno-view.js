// Atualizando a view - Versão com DOM

const AlunoView = {
    
    // Objeto que armazenará referências aos elementos HTML
    elementos: {},

    // Indica se o formulário está em mode de edição
    modoEdicao: false,

    // Localiza e armazena os elementos da página
    // Deve ser executado antes dos demais
    iniciar() {
        AlunoView.elementos.formulario = 
            document.querySelector("#form-aluno");

        AlunoView.elementos.ra = 
            document.querySelector("#ra");
        
        AlunoView.elementos.nome =
            document.querySelector("#nome");

        AlunoView.elementos.email =
            document.querySelector("#email");

        AlunoView.elementos.curso =
            document.querySelector("#curso");

        AlunoView.elementos.turma = 
            document.querySelector("#turma");

        AlunoView.elementos.mensagem =
            document.querySelector("#mensagem");

        AlunoView.elementos.corpoTabela = 
            document.querySelector(
                "#corpo-tabela-alunos"
            );

        AlunoView.elementos.totalAlunos =
            document.querySelector("#total-alunos");

        AlunoView.elementos.saidaJson =
            document.querySelector("#saida-json");
            
            // NOVA REFERÊNCIA DA VERSÃO 03
            
            AlunoView.elementos.botaoSalvar = 
            document.querySelector("#botao-salvar");

            AlunoView.elementos.botaoCancelar = 
            document.querySelector("#botao-cancelar");

    //         AlunoView.elementos.botaoLimpar =
    // document.querySelector("btn-limpar-dados");
            
        },

        // Regisra uma função que será executada quando o 
        // formulário for enviado

        configurarFormulario(aoEnviar) {
            AlunoView.elementos.formulario.addEventListener(
                "submit",
                aoEnviar
            );
        },
        
        // Registra uma função que será executada ao clicar em cancelar
        configurarBotaoCancelar(aoCancelar) {
            AlunoView.elementos.botaoCancelar
                .addEventListener("click", aoCancelar);
        },

        // Configura os botões de editar e excluír

        // Utilizamos um unico evento no corpo da tabela
        configurarAcoesTabela(aoEditar, aoExcluir) {
            AlunoView.elementos.corpoTabela
                .addEventListener("click", evento => {
                    // Closest() procura o botao clicado
                    const botao = evento.target.closest(
                        "button[data-acao]"
                    );

                    // Se o clique não ocorreu em um botão de ação encerramos a função
                    if (!botao) {
                        return;
                    }

                    // Recupera os valores armazenados
                    // nos atributos data-* do botão
                    const acao = botao.dataset.acao;
                    const id = Number(botao.dataset.id);

                    if(acao === "editar") {
                        aoEditar(id);
                        return;
                    }

                    if (acao === "excluir") {
                        aoExcluir(id);
                    }
                });
        },
        
    // A view coleta somente valores
    // Le as propriedades value de cada campo:
    lerDados() {
        return {
        ra: AlunoView.elementos.ra.value,
        nome: AlunoView.elementos.nome.value,
        email: AlunoView.elementos.email.value,
        curso: AlunoView.elementos.curso.value,
        turma: AlunoView.elementos.turma.value
    };
},

// Preenche o formulário com um aluno recebido da API

preencherFormulario(aluno) {
    AlunoView.elementos.ra.value = aluno.ra;
    AlunoView.elementos.nome.value = aluno.nome;
    AlunoView.elementos.email.value = aluno.email;
    AlunoView.elementos.curso.value = aluno.curso;
    AlunoView.elementos.turma.value = aluno.turma;
},

// Apresenta uma mensagem na interface(sucesso, erro ou informação)
exibirMensagem(mensagem, tipo) {
    AlunoView.elementos.mensagem.textContent = 
        mensagem;

    // Classes usadads pelos CSS
    AlunoView.elementos.mensagem.className = 
    `mensagem ${tipo}`;
},

// Cria celula da tabela

// Textcontent é utilizado para inserir texto
// de forma segura, sem interpreta-lo como html
criarCelula(valor) {
    const celula = document.createElement("td");

    celula.textContent = valor;

    return celula;
},

// Cria botão de ação
CriarBotao(texto, classe, acao, id) {
    const botao = document.createElement("button");
    
    // Evita que o botão tente enviar
    // algum formulário
    botao.type = "button";

    botao.textContent = texto;
    botao.className = classe;

    // Os atributos data-* armazenam informações no próprio elemento html
    botao.dataset.acao = acao;
    botao.dataset.id = id;

    return botao;
},

// Exibe lista de alunos na tabela
exibirLista(alunos) {
    
    //Atualiza a quantidade total de alunos
    AlunoView.elementos.totalAlunos.textContent =
    `Total: ${alunos.length}`;
    
    // Remove as linhas exibidas anteriormente
    AlunoView.elementos.corpoTabela.innerHTML = "";

    // Se o array estiver vazio cria uma linha informando
    // que não existem alunos

    if (alunos.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 8;
        celula.textContent = 
        "Nenhum aluno foi cadastrado.";

        linha.appendChild(celula);

        AlunoView.elementos.corpoTabela.appendChild(linha);

        return;
    }

    // Cria uma linha para cada aluno recebido.
    alunos.forEach(aluno => {
        const linha = document.createElement("tr");

        linha.appendChild(
            AlunoView.criarCelula(aluno.id)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.ra)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.nome)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.email)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.curso)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.turma)
        );

        linha.appendChild(
            AlunoView.criarCelula(
                aluno.ativo ? "Sim" : "Não"
            )
        );

        // Cria a célula das acoes
        const celulaAcoes =
            document.createElement("td");

        celulaAcoes.className = "acoes-tabela";

        // Botão de edição
        const botaoEditar = 
            AlunoView.CriarBotao(
                "Editar",
                "botao-editar",
                "editar",
                aluno.id
            );

        // Botão de exclusão
        const botaoExcluir = 
        AlunoView.CriarBotao(
            "Excluir",
            "botao-excluir",
            "excluir",
            aluno.id
        );

        celulaAcoes.appendChild(botaoEditar);
        celulaAcoes.appendChild(botaoExcluir);

        linha.appendChild(celulaAcoes);

        AlunoView.elementos.corpoTabela
            .appendChild(linha);

    });
},

// Exibe os alunos no formato JSON
exibirJson(alunos) {
    AlunoView.elementos.saidaJson.textContent =
    JSON.stringify(alunos, null, 2);
},

// Altera o formulário entre
// mode de cadastro
// modo de edição

alterarModoEdicao(editando) {
    AlunoView.modoEdicao = editando;

    // Mostra ou esconde botão de cancelamento
    AlunoView.elementos.botaoCancelar.hidden = 
        !editando;

    // Altera o texto do botão principal.
    AlunoView.elementos.botaoSalvar.textContent = 
        editando
        ? "Atualizar aluno"
        : "Cadastrar aluno";
},

    // Altera o estado enquanto uma requisição 
    // estiver sendo processada
    alterarEstadoFormulario(processando) {
        AlunoView.elementos.botaoSalvar.disabled =
            processando;

        AlunoView.elementos.botaoCancelar.disabled =
            processando;

        if (processando) {
            AlunoView.elementos.botaoSalvar.textContent = 
                AlunoView.modoEdicao
                ? "Atualizando..."
                : "Salvando...";
            return;
        }
        AlunoView.elementos.botaoSalvar.textContent = 
            AlunoView.modoEdicao
            ? "Atualizar aluno"
            : "Cadastrar aluno";
    },

// Limpa os campos depois de um cadastro
limparFormulario() {
    AlunoView.elementos.formulario.reset();

    // Devolve o foco para o campo RA
    AlunoView.elementos.ra.focus();
},

// Solicita confirmação antes da exclusao
    ConfirmarExclusao() {
        return confirm(
            "Desja realmente excluir este aluno?"
        );
    },

    // Leva a pagina até o formulário
    irParaFormulario() {
        AlunoView.elementos.formulario.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        AlunoView.elementos.ra.focus();
    }
};
