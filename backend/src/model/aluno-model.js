/*
 * O Model normaliza e valida os dados dos alunos.
 * O armazenamento agora pertence ao Repository.
 */
const AlunoModel = {
    /*
     * Normaliza um texto (tira espaços; null/undefined viram "").
     */
    normalizarTexto(valor) {
        if (valor === null || valor === undefined) {
            return "";
        }

        return String(valor).trim();
    },

    /*
     * Valida o e-mail.
     */
    validarEmail(email) {
        return email.includes("@") && email.includes(".");
    },

    /*
     * Converte e valida um ID. Devolve null se for inválido.
     */
    converterId(id) {
        const idNumerico = Number(id);

        if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
            return null;
        }

        return idNumerico;
    },

    /*
     * Normaliza e valida os dados de um aluno.
     */
    validarDados(dados) {
        const aluno = {
            ra: AlunoModel.normalizarTexto(dados?.ra),
            nome: AlunoModel.normalizarTexto(dados?.nome),
            email: AlunoModel.normalizarTexto(dados?.email).toLowerCase(),
            curso: AlunoModel.normalizarTexto(dados?.curso),
            turma: AlunoModel.normalizarTexto(dados?.turma)
        };

        // Verifica os campos obrigatórios.
        if (
            aluno.ra === "" ||
            aluno.nome === "" ||
            aluno.email === "" ||
            aluno.curso === "" ||
            aluno.turma === ""
        ) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Todos os campos são obrigatórios."
            };
        }

        // Valida o e-mail.
        if (!AlunoModel.validarEmail(aluno.email)) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Informe um e-mail válido."
            };
        }

        return {
            sucesso: true,
            dados: aluno
        };
    }
};

export default AlunoModel;
