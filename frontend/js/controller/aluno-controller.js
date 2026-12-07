/*
 * O Controller coordena Model, View e Service.
 */
const AlunoController = {
    // ID do aluno em edição. null = formulário no modo de cadastro.
    idEmEdicao: null,

    /*
     * Inicia a aplicação.
     */
    async iniciar() {
        AlunoView.iniciar();
        AlunoView.configurarFormulario(AlunoController.salvar);
        AlunoView.configurarBotaoCancelar(AlunoController.cancelarEdicao);
        AlunoView.configurarAcoesTabela(
            AlunoController.iniciarEdicao,
            AlunoController.excluir
        );

        AlunoView.exibirMensagem("Carregando alunos...", "informacao");

        try {
            await AlunoController.atualizarVisualizacao();
            AlunoView.exibirMensagem("Dados carregados com sucesso.", "sucesso");
        } catch (erro) {
            AlunoView.exibirMensagem(erro.message, "erro");
        }
    },

    /*
     * Cadastra ou atualiza, dependendo de idEmEdicao.
     */
    async salvar(evento) {
        // Não deixa a página recarregar.
        evento.preventDefault();

        // Lê e valida os dados.
        const validacao = AlunoModel.validar(AlunoView.lerDados());

        if (!validacao.sucesso) {
            AlunoView.exibirMensagem(validacao.mensagem, "erro");
            return;
        }

        AlunoView.alterarEstadoFormulario(true);

        try {
            let resultado;

            if (AlunoController.idEmEdicao === null) {
                // Sem ID em edição: novo cadastro (POST).
                AlunoView.exibirMensagem("Cadastrando aluno...", "informacao");
                resultado = await AlunoService.cadastrar(validacao.dados);
            } else {
                // Com ID em edição: atualização (PUT).
                AlunoView.exibirMensagem("Atualizando aluno...", "informacao");
                resultado = await AlunoService.atualizar(
                    AlunoController.idEmEdicao,
                    validacao.dados
                );
            }

            // Atualiza a tabela depois da operação.
            await AlunoController.atualizarVisualizacao();

            // Sai do modo de edição.
            AlunoController.idEmEdicao = null;
            AlunoView.limparFormulario();
            AlunoView.alterarModoEdicao(false);

            // Mostra a mensagem enviada pela API.
            AlunoView.exibirMensagem(resultado.mensagem, "sucesso");
        } catch (erro) {
            AlunoView.exibirMensagem(erro.message, "erro");
        } finally {
            AlunoView.alterarEstadoFormulario(false);
        }
    },

    /*
     * Começa a edição de um aluno (botão Editar).
     */
    async iniciarEdicao(id) {
        AlunoView.exibirMensagem("Carregando dados do aluno...", "informacao");

        try {
            // GET /api/alunos/:id
            const aluno = await AlunoService.buscarPorId(id);

            AlunoController.idEmEdicao = id;
            AlunoView.preencherFormulario(aluno);
            AlunoView.alterarModoEdicao(true);
            AlunoView.irParaFormulario();

            AlunoView.exibirMensagem(
                "Altere os dados e clique em Atualizar aluno.",
                "informacao"
            );
        } catch (erro) {
            AlunoView.exibirMensagem(erro.message, "erro");
        }
    },

    /*
     * Cancela a edição atual (botão Cancelar edição).
     */
    cancelarEdicao(evento) {
        // O ?. permite chamar o método mesmo sem evento.
        evento?.preventDefault();

        AlunoController.idEmEdicao = null;
        AlunoView.limparFormulario();
        AlunoView.alterarModoEdicao(false);
        AlunoView.exibirMensagem("Edição cancelada.", "informacao");
    },

    /*
     * Exclui um aluno (botão Excluir).
     */
    async excluir(id) {
        // Pergunta antes de excluir.
        if (!AlunoView.confirmarExclusao()) {
            return;
        }

        AlunoView.exibirMensagem("Excluindo aluno...", "informacao");

        try {
            // DELETE /api/alunos/:id
            const resultado = await AlunoService.remover(id);

            // Se o aluno excluído estava em edição, cancela a edição.
            if (AlunoController.idEmEdicao === id) {
                AlunoController.idEmEdicao = null;
                AlunoView.limparFormulario();
                AlunoView.alterarModoEdicao(false);
            }

            await AlunoController.atualizarVisualizacao();
            AlunoView.exibirMensagem(resultado.mensagem, "sucesso");
        } catch (erro) {
            AlunoView.exibirMensagem(erro.message, "erro");
        }
    },

    /*
     * Consulta a API e atualiza a tabela e o JSON.
     */
    async atualizarVisualizacao() {
        const alunos = await AlunoService.listar();
        AlunoView.exibirLista(alunos);
        AlunoView.exibirJson(alunos);
    }
};

// Inicia a aplicação.
AlunoController.iniciar();
