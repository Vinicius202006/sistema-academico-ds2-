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

    // converte e valida um id
    converterId(id) {
        const idNumerico = Number(id);

        if (
            !Number.isInteger(idNumerico) ||
            idNumerico <= 0
        ) {
            return null;
        }
        return idNumerico;
        },

        // Normaliza e valida os dados
        validarDados(dados) {
        const aluno = {
            ra: AlunoModel.normalizarTexto(dados?.ra),

            nome:
                AlunoModel.normalizarTexto(dados?.nome),
            
            email:
                AlunoModel
                .normalizarTexto(dados?.email)
                .toLowerCase(),

            curso:
                AlunoModel.normalizarTexto(dados?.curso),

            turma:
                AlunoModel.normalizarTexto(dados?.turma),
        };
        
        const { ra, nome, email, curso, turma } = aluno;

        //verifica campos obrigatórios
        if (
            ra === "" ||
            nome === "" ||
            email === "" ||
            curso === "" ||
            turma === "" 
        ) {
            // Devolve objeto ao inves da mensagem:
            return {
                sucesso: false,
                status: 400,
                mensagem: "Todos os campos são obrigatórios."
            };
        }
      
        // Valida email
        if (!AlunoModel.validarEmail(email)) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Informe um email válido."
            };
        }

        // Retorna os dados validados
        return {
            sucesso: true,
            dados: aluno
        };
    }
};

// Exporta o model
export default AlunoModel;
