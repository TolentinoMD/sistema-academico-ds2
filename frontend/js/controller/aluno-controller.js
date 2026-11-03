// liga o model, a view e o service
const AlunoController = {
    async iniciar() {
        AlunoView.configurarFormulario(AlunoController.cadastrar);

        try {
            await AlunoController.carregarAlunos();
        } catch (erro) {
            AlunoView.mostrarMensagem("Não foi possível conectar ao servidor.", "erro");
        }
    },

    async cadastrar(evento) {
        evento.preventDefault(); // não deixa a página recarregar

        const validacao = AlunoModel.validar(AlunoView.lerDados());

        if (!validacao.sucesso) {
            AlunoView.mostrarMensagem(validacao.mensagem, "erro");
            return;
        }

        try {
            const resultado = await AlunoService.cadastrar(validacao.dados);

            AlunoView.mostrarMensagem(resultado.mensagem, "sucesso");
            AlunoView.limparFormulario();

            await AlunoController.carregarAlunos();
        } catch (erro) {
            AlunoView.mostrarMensagem(erro.message, "erro");
        }
    },

    async carregarAlunos() {
        const alunos = await AlunoService.listar();
        AlunoView.mostrarAlunos(alunos);
    }
};

AlunoController.iniciar();
