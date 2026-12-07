// Carrega variaveis presentes no arquivo .env
import "dotenv/config";

// Importa versão Mysql2 que trabalha com promisses
import mysql from "mysql2/promise";

// Cria um pool de conexões

// Mantem conexoes disponiveis para 
// atender às requisições
const pool = mysql.createPool({
    
    // Endereço do servidor Mysql
    host: process.env.DB_HOST,

    // Porta convertida para número
    port: Number(process.env.DB_PORT) || 3306,

    // Credenciais do Banco
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,

    // Banco que será utilizado
    database: process.env.DB_NAME,

    // Aguarda quando todas as conexões estiverem ocupads
    waitForConnections: true,

    // Quantidade máxima de conexões
    connectionLimit:
        Number(process.env.DB_CONNECTION_LIMIT) || 10,

    // Não definiremos limite fixo para a fila de espera
    queueLimit: 0
});

    // Testa a comunicação com o banco

    export async function testarConexao() {
        // O pool executa uma consulta simples.

        // Se não conseguir conectar, uma exceção será lançada
        await pool.query("SELECT 1");
    }

    // Exporta o pool para os repositores
    export default pool;