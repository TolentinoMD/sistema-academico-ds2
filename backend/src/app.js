import express from "express";
import cors from "cors";
import alunoRoutes from "./routes/aluno-routes.js";

const app = express();

app.use(cors()); // libera o acesso do frontend
app.use(express.json()); // le o JSON que vem no body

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

// tratamento de erros (ex: JSON inválido)
app.use((erro, req, res, next) => {
    if (erro.type === "entity.parse.failed") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "JSON inválido."
        });
    }

    console.error(erro);

    return res.status(500).json({
        sucesso: false,
        mensagem: "Erro interno do servidor."
    });
});

export default app;
