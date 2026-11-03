import AlunoModel from "../model/aluno-model.js";

const AlunoController = {
    // GET /api/alunos
    listar(req, res) {
        const alunos = AlunoModel.listar();

        return res.status(200).json({
            total: alunos.length,
            dados: alunos
        });
    },

    // POST /api/alunos
    cadastrar(req, res) {
        const resultado = AlunoModel.cadastrar(req.body || {});

        if (!resultado.sucesso) {
            return res.status(resultado.status).json({
                sucesso: false,
                mensagem: resultado.mensagem
            });
        }

        return res.status(201).json({
            sucesso: true,
            mensagem: "Aluno cadastrado com sucesso.",
            dados: resultado.aluno
        });
    }
};

export default AlunoController;
