// os alunos ficam guardados em memória (somem quando o servidor reinicia)
const alunos = [];
let proximoId = 1;

const AlunoModel = {
    listar() {
        return alunos;
    },

    cadastrar(dados) {
        const ra = String(dados.ra || "").trim();
        const nome = String(dados.nome || "").trim();
        const email = String(dados.email || "").trim();
        const curso = String(dados.curso || "").trim();
        const turma = String(dados.turma || "").trim();

        if (!ra || !nome || !email || !curso || !turma) {
            return { sucesso: false, status: 400, mensagem: "Todos os campos são obrigatórios." };
        }

        if (!email.includes("@") || !email.includes(".")) {
            return { sucesso: false, status: 400, mensagem: "Informe um e-mail válido." };
        }

        // o RA não pode repetir
        const raExiste = alunos.find(aluno => aluno.ra === ra);

        if (raExiste) {
            return { sucesso: false, status: 409, mensagem: "Já existe um aluno com esse RA." };
        }

        const aluno = {
            id: proximoId,
            ra,
            nome,
            email,
            curso,
            turma,
            ativo: true
        };

        proximoId++;
        alunos.push(aluno);

        return { sucesso: true, aluno };
    }
};

export default AlunoModel;
