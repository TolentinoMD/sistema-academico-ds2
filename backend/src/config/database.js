/*
 * Carrega as variáveis presentes no arquivo .env.
 */
import "dotenv/config";

/*
 * Importa a versão do mysql2 que trabalha com Promises.
 */
import mysql from "mysql2/promise";

/*
 * Cria um pool de conexões.
 * O pool mantém conexões disponíveis para atender as requisições.
 */
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    // Aguarda quando todas as conexões estiverem ocupadas.
    waitForConnections: true,

    // Quantidade máxima de conexões.
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,

    // Zero = sem limite fixo para a fila de espera.
    queueLimit: 0
});

/*
 * Testa a comunicação com o banco.
 * Se não conseguir conectar, uma exceção será lançada.
 */
export async function testarConexao() {
    await pool.query("SELECT 1");
}

/*
 * Exporta o pool para os Repositories.
 */
export default pool;
