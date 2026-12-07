/*
 * Carrega o arquivo .env.
 */
import "dotenv/config";

/*
 * Importa a aplicação Express.
 */
import app from "./app.js";

/*
 * Importa o teste da conexão com o banco.
 */
import { testarConexao } from "./config/database.js";

const PORTA = Number(process.env.PORT) || 3000;

/*
 * Testa o MySQL antes de liberar o servidor.
 */
async function iniciarServidor() {
    try {
        await testarConexao();

        console.log("Conexão com o MySQL realizada com sucesso.");

        app.listen(PORTA, () => {
            console.log(`Servidor disponível em http://localhost:${PORTA}`);
        });
    } catch (erro) {
        console.error("Não foi possível conectar ao MySQL:", erro.message);

        // Encerra a aplicação indicando erro.
        process.exit(1);
    }
}

iniciarServidor();
