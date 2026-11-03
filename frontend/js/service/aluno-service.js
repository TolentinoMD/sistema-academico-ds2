// faz as requisições para o backend usando fetch
const AlunoService = {
    URL_API: "http://localhost:3000/api/alunos",

    async listar() {
        const resposta = await fetch(AlunoService.URL_API);
        const resultado = await resposta.json();

        return resultado.dados;
    },

    async cadastrar(aluno) {
        const resposta = await fetch(AlunoService.URL_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(aluno)
        });

        const resultado = await resposta.json();

        // se der erro (400 ou 409) manda a mensagem da API pro controller
        if (!resposta.ok) {
            throw new Error(resultado.mensagem);
        }

        return resultado;
    }
};
