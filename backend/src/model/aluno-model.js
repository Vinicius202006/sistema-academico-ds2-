// Array para armazenamento temporário de alunos

const alunos = [];

// Criando aluno Model
const AlunoModel = {

    // Padroniza valor textual antes de usa-lo
    normalizarTexto(valor) {
        if (valor === null || valor === undefined) {
            return "";
        }

        return String(valor).trim();
    },

    // Valida email
    validarEmail(email) {
        return email.includes("@") && email.includes(".");
    },

    // Converte id para número
    converterId(id) {
        const idNumerico = Number(id);

        if (
            !Number.isInteger(idNumerico) ||
            idNumerico <=0
        ) {
            return null;
        }
        return idNumerico;
    },

    // Localiza a posição de um aluno no array
    // utilizando seu ID

    // findIndex() devolve o indice do elemnto

    // Quando o aluno não é encontrado,
    // findIndex() devolve -1.
    localizarIndicePorId(id) {
            const idNumerico = AlunoModel.converterId(id);

            if (idNumerico === null) {
                return -1;
            }

            return alunos.findIndex(
                aluno => aluno.id === idNumerico
            );
        },    

    // Localiza RA
        localizarPorRa(ra, idIgnorado = null) {
            return alunos.find(
                aluno =>
                    aluno.ra === ra &&
                    aluno.id !== idIgnorado
    );
},

    // Calcula proximo identificador(se não houver nenhum cadastrado o primeiro id será 1)
    gerarProximoId() {
        if (alunos.length === 0) {
            return 1;
        }
    
        //Cria um array contendo somente os IDs
        const ids = alunos.map(
            aluno => aluno.id
        );

        // MathMax encontra o maior ID
        // O operador ... espalha os valores do array
        //Spread entrega cada numero do array como argumento para o mathmax
        const maiorId = Math.max(...ids);

        // O próximo id será o maior mais 1.
        return maiorId + 1;
    },

    // Normaliza e valida dados recebidos
    validarDados(dados, idIgnorado = null) {
        // Normaliza valores recebediso
        const alunoValidado = {
            ra: AlunoModel.normalizarTexto(dados?.ra),
            nome: AlunoModel.normalizarTexto(dados?.nome),

            email: AlunoModel
            .normalizarTexto(dados?.email)
            .toLowerCase(),

            curso: AlunoModel.normalizarTexto(dados?.curso),
            turma: AlunoModel.normalizarTexto(dados?.turma)
        };

        //verifica campos obrigatórios
        if (
        alunoValidado.ra === "" ||
        alunoValidado.nome === "" ||
        alunoValidado.email === "" ||
        alunoValidado.curso === "" ||
        alunoValidado.turma === ""
        ) {
            // Devolve objeto ao inves da mensagem:
            return {
                sucesso: false,
                status: 400,
                mensagem: "Todos os campos são obrigatórios."
            };
        }
        // Envia o email para o método validar email
        if (!AlunoModel.validarEmail(alunoValidado.email)) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Informe um email valido."
            };
        }
        // Verifica se RA não se repete(de outro aluno)
        if (
            AlunoModel.localizarPorRa(
                alunoValidado.ra,
            idIgnorado
        )
    ) {
    return {
        sucesso: false,
        status: 409,
        mensagem: "Já existe um aluno com esse RA."
    };
}

// Retorna os dados normalizados.
return {
    sucesso: true,
    dados: alunoValidado
};
},

// Cadastra um novo aluno
cadastrar(dados) {

// Valida dados
const validacao =
    AlunoModel.validarDados(dados);

    if(!validacao.sucesso) {
    return validacao;
    }
    // Cria o novo aluno
    const aluno = {
        id: AlunoModel.gerarProximoId(),

        // Espalha propriedades validadas:
        // ra, nome, email, curso e turma.
        ...validacao.dados,

        ativo: true
};
    // Adiciona o aluno ao array
    alunos.push(aluno);

    return {
        sucesso: true,
        status: 201,

        // retorna uma cópia do aluno
        aluno: { ...aluno }
    };
},

    // Lista todos os alunos
    listar() {
        return alunos.map(
            aluno => ({ ...aluno })
        );
    },
    // Busca um aluno por ID
    buscarPorId(id) {

        // Localiza a posição do aluno
        const indice = 
            AlunoModel.localizarIndicePorId(id);

            // -1 = aluno não enconstrado
            if(indice === -1) {
                return {
                    sucesso: false,
                    status: 404,
                    mensagem: "Aluno não encontrado."
                };
            }

            return {
                sucesso: true,
                status: 200,
                aluno: { ...alunos[indice] }
            };
        },

        // Atualiza os dados de um aluno 
        atualizar(id, dados) {
        
        // Localiza o aluno que será atualizado
        const indice = 
            AlunoModel.localizarIndicePorId(id);

            if (indice === -1) {
            return {
                sucesso: false,
                status: 404,
                mensagem: "Aluno não encontrado."
            };
        }
        
        // Recupera o aluno armazenado em array
        const alunoAtual = alunos[indice];

        // Valida os novos dados.

        // O id atual é ignorado na verificação de
        // RA duplicado
        const validacao = AlunoModel.validarDados(
            dados,
            alunoAtual.id
        );

        if (!validacao.sucesso) {
            return validacao;
        }

        // Atualiza somente os campos editaveis

        // id e situação do aluno são preservados.
        alunos[indice] = {
            ...alunoAtual,
            ...validacao.dados
        };

        return {
            sucesso: true,
            status: 200,
            aluno: { ...alunos[indice] }
        };
    },

    
    // Exclui um aluno pelo ID
    remover(id) {
        // Localiza a posição do aluno
        const indice = 
            AlunoModel.localizarIndicePorId(id);

            if (indice === -1) {
                return {
                    sucesso: false,
                    status: 404,
                    mensagem: "Aluno não encontrado."
                };
            }
            
            // splice() remove um elemento do array
            // primeiro argumento é a posição
            // o segundo é a quantidade removida
            
            const removidos = alunos.splice(indice, 1);

            // recupera o primeiro elemento removido.
            const alunoRemovido = removidos [0];

            return {
            sucesso: true,
            status: 200,
            aluno: { ...alunoRemovido }
            };
        }
    };

    // Exporta o Model
    export default AlunoModel;

      