// valida os dados antes de enviar para a API
const AlunoModel = {
    validar(dados) {
        const aluno = {
            ra: dados.ra.trim(),
            nome: dados.nome.trim(),
            email: dados.email.trim(),
            curso: dados.curso.trim(),
            turma: dados.turma.trim()
        };

        if (!aluno.ra || !aluno.nome || !aluno.email || !aluno.curso || !aluno.turma) {
            return { sucesso: false, mensagem: "Preencha todos os campos." };
        }

        if (!aluno.email.includes("@") || !aluno.email.includes(".")) {
            return { sucesso: false, mensagem: "E-mail inválido." };
        }

        return { sucesso: true, dados: aluno };
    }
};
