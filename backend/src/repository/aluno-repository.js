// Importa o pool de conexões
import pool from "../config/database.js";

// Converte o registro retornado pelo MySQL
// para o foramto utilizado pela api
function mapearAluno(registro) {
    if (!registro) {
        return null;
    }

    return {
        id: registro.id,
        ra: registro.ra,
        nome: registro.nome,
        email: registro.email,
        curso: registro.curso,
        turma: registro.turma,

        // MySql devolve boolean com 0 ou 1
        ativo: Boolean(registro.ativo)
    };
}

// O repository concentra os comandos SQL
const AlunoRepository = {
    
    // Lista todos os alunos
    async listar() {
        const sql = ` 
        SELECT
            id,
            ra,
            nome,
            email,
            curso,
            turma,
            ativo
            FROM alunos
            ORDER BY id
            `;

            // O primeiro item contém os registros
            const [registros] = await pool.execute(sql);

            return registros.map(mapearAluno);

            },

            // Busca um aluno pelo ID
            async buscarPorId(id) {
                const sql = ` 
            SELECT
                id,
                ra,
                nome,
                email,
                curso,
                turma,
                ativo
                FROM alunos
                WHERE id = ?
                LIMIT 1
                `;

                // O ponto de interrogação é substituido pelo valor enviado
                // no array
                const [registros] = await pool.execute(
                    sql,
                    [id]
                );

                return mapearAluno(registros[0]);
            },

            // Busca um aluno pelo Ra

            // idIgnorado é utilizado na atualização
            async buscarPorRa(ra, idIgnorado = null) {
                let sql;
                let valores;

                if(idIgnorado === null) {
                    sql = ` 
            SELECT
                id,
                ra,
                nome,
                email,
                curso,
                turma,
                ativo
                FROM alunos
                WHERE ra = ?
                LIMIT 1
                `;

                valores = [ra];
                } else {
                    sql = ` 
            SELECT
                id,
                ra,
                nome,
                email,
                curso,
                turma,
                ativo
                FROM alunos
                WHERE ra = ?
                    AND id <> ?
                LIMIT 1
                `;

                valores = [ra, idIgnorado];
                }

                const [registros] =
                    await pool.execute(sql, valores);

                return mapearAluno(registros[0]);
                },
            
            // Insere um aluno
            async cadastrar(dados) {
            const sql = ` 
            INSERT INTO alunos ( 
                ra,
                nome,
                email,
                curso,
                turma,
                ativo
            )
            VALUES (?, ?, ?, ?, ?, TRUE)
                `;

            const valores = [
                dados.ra,
                dados.nome,
                dados.email,
                dados.curso,
                dados.turma
            ];

        // resultado.InsertId contém o ID gerado
        // pelo auto_incrment
        const [resultado] = 
            await pool.execute(sql, valores);
            
            // consulta e devolve o aluno criado
            return AlunoRepository.buscarPorId(
                resultado.insertId
            );
    },

    // Atualiza os dados de um aluno
    async atualizar(id, dados) {
        const sql = ` 
        UPDATE alunos
        SET
            ra = ?,
            nome = ?,
            email = ?,
            curso = ?,
            turma = ?
            WHERE id = ?
            `;

            const valores = [
                dados.ra,
                dados.nome,
                dados.email,
                dados.curso,
                dados.turma,
                id
            ];

            await pool.execute(sql, valores);

            return AlunoRepository.buscarPorId(id);
    },

    // Exclui um aluno
    async remover(id) {
        const sql = `
        DELETE FROM alunos
        WHERE id = ?
        `;

        const [resultado] =
            await pool.execute(sql, [id]);

            // indica quantos registros foram afetados
            return resultado.affectedRows;
    }
};

export default AlunoRepository;