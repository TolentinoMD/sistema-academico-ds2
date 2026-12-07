import express from "express";
import cors from "cors";
import alunoRoutes from "./routes/aluno-routes.js";

const app = express();

app.use(cors()); // libera o acesso do frontend
app.use(express.json()); // lê o JSON que vem no body

// GET /api/health - verifica se o servidor está funcionando
app.get("/api/health", (req, res) => {
    return res.status(200).json({
        status: "ok",
        mensagem: "Servidor Express funcionando."
    });
});

app.use("/api/alunos", alunoRoutes);

// rota que não existe
app.use((req, res) => {
    return res.status(404).json({
        sucesso: false,
        mensagem: "Rota não encontrada."
    });
});

/*
 * Middleware global de erros.
 * Tem quatro parâmetros: erro, req, res e next.
 */
app.use((erro, req, res, next) => {
    // JSON inválido no corpo da requisição.
    if (erro.type === "entity.parse.failed") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O corpo da requisição contém um JSON inválido."
        });
    }

    // Proteção extra: valor repetido em campo UNIQUE do MySQL (RA).
    if (erro.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            sucesso: false,
            mensagem: "Já existe um aluno com esse RA."
        });
    }

    // Mostra os detalhes no terminal.
    console.error("Erro interno do servidor:", erro);

    // Mensagem genérica para o cliente.
    return res.status(500).json({
        sucesso: false,
        mensagem: "Erro interno do servidor."
    });
});

export default app;
