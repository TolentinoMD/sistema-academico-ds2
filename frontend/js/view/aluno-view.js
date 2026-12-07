/*
 * A View manipula os elementos da tela.
 */
const AlunoView = {
    // Guarda as referências aos elementos HTML.
    elementos: {},

    // Indica se o formulário está em modo de edição.
    modoEdicao: false,

    /*
     * Localiza os elementos da página.
     */
    iniciar() {
        AlunoView.elementos.formulario = document.querySelector("#form-aluno");
        AlunoView.elementos.ra = document.querySelector("#ra");
        AlunoView.elementos.nome = document.querySelector("#nome");
        AlunoView.elementos.email = document.querySelector("#email");
        AlunoView.elementos.curso = document.querySelector("#curso");
        AlunoView.elementos.turma = document.querySelector("#turma");
        AlunoView.elementos.mensagem = document.querySelector("#mensagem");
        AlunoView.elementos.corpoTabela = document.querySelector("#corpo-tabela-alunos");
        AlunoView.elementos.saidaJson = document.querySelector("#saida-json");
        AlunoView.elementos.botaoSalvar = document.querySelector("#botao-salvar");
        AlunoView.elementos.botaoCancelar = document.querySelector("#botao-cancelar");
    },

    /*
     * Configura o envio do formulário.
     */
    configurarFormulario(aoEnviar) {
        AlunoView.elementos.formulario.addEventListener("submit", aoEnviar);
    },

    /*
     * Configura o botão Cancelar edição.
     */
    configurarBotaoCancelar(aoCancelar) {
        AlunoView.elementos.botaoCancelar.addEventListener("click", aoCancelar);
    },

    /*
     * Configura os botões Editar e Excluir.
     * Usa um único evento no corpo da tabela.
     */
    configurarAcoesTabela(aoEditar, aoExcluir) {
        AlunoView.elementos.corpoTabela.addEventListener("click", evento => {
            // closest() procura o botão que foi clicado.
            const botao = evento.target.closest("button[data-acao]");

            // Se o clique não foi num botão de ação, não faz nada.
            if (!botao) {
                return;
            }

            // Lê os valores guardados nos atributos data-* do botão.
            const acao = botao.dataset.acao;
            const id = Number(botao.dataset.id);

            if (acao === "editar") {
                aoEditar(id);
                return;
            }

            if (acao === "excluir") {
                aoExcluir(id);
            }
        });
    },

    /*
     * Lê os campos do formulário.
     */
    lerDados() {
        return {
            ra: AlunoView.elementos.ra.value,
            nome: AlunoView.elementos.nome.value,
            email: AlunoView.elementos.email.value,
            curso: AlunoView.elementos.curso.value,
            turma: AlunoView.elementos.turma.value
        };
    },

    /*
     * Preenche o formulário com um aluno vindo da API.
     */
    preencherFormulario(aluno) {
        AlunoView.elementos.ra.value = aluno.ra;
        AlunoView.elementos.nome.value = aluno.nome;
        AlunoView.elementos.email.value = aluno.email;
        AlunoView.elementos.curso.value = aluno.curso;
        AlunoView.elementos.turma.value = aluno.turma;
    },

    /*
     * Mostra uma mensagem (tipo: sucesso, erro ou informacao).
     */
    exibirMensagem(mensagem, tipo) {
        AlunoView.elementos.mensagem.textContent = mensagem;
        AlunoView.elementos.mensagem.className = `mensagem ${tipo}`;
    },

    /*
     * Cria uma célula da tabela.
     */
    criarCelula(valor) {
        const celula = document.createElement("td");
        celula.textContent = valor;
        return celula;
    },

    /*
     * Cria um botão de ação (Editar ou Excluir).
     */
    criarBotao(texto, classe, acao, id) {
        const botao = document.createElement("button");

        // type="button" evita que o botão envie o formulário.
        botao.type = "button";
        botao.textContent = texto;
        botao.className = classe;

        // Os atributos data-* guardam informações no próprio elemento.
        botao.dataset.acao = acao;
        botao.dataset.id = id;

        return botao;
    },

    /*
     * Mostra a lista de alunos na tabela.
     */
    exibirLista(alunos) {
        // Limpa as linhas anteriores.
        AlunoView.elementos.corpoTabela.innerHTML = "";

        if (alunos.length === 0) {
            const linha = document.createElement("tr");
            const celula = document.createElement("td");

            // A tabela tem oito colunas.
            celula.colSpan = 8;
            celula.textContent = "Nenhum aluno foi cadastrado.";

            linha.appendChild(celula);
            AlunoView.elementos.corpoTabela.appendChild(linha);
            return;
        }

        alunos.forEach(aluno => {
            const linha = document.createElement("tr");

            linha.appendChild(AlunoView.criarCelula(aluno.id));
            linha.appendChild(AlunoView.criarCelula(aluno.ra));
            linha.appendChild(AlunoView.criarCelula(aluno.nome));
            linha.appendChild(AlunoView.criarCelula(aluno.email));
            linha.appendChild(AlunoView.criarCelula(aluno.curso));
            linha.appendChild(AlunoView.criarCelula(aluno.turma));
            linha.appendChild(AlunoView.criarCelula(aluno.ativo ? "Sim" : "Não"));

            // Célula com os botões de ação.
            const celulaAcoes = document.createElement("td");
            celulaAcoes.className = "acoes-tabela";

            celulaAcoes.appendChild(
                AlunoView.criarBotao("Editar", "botao-editar", "editar", aluno.id)
            );
            celulaAcoes.appendChild(
                AlunoView.criarBotao("Excluir", "botao-excluir", "excluir", aluno.id)
            );

            linha.appendChild(celulaAcoes);
            AlunoView.elementos.corpoTabela.appendChild(linha);
        });
    },

    /*
     * Mostra os dados no formato JSON.
     */
    exibirJson(alunos) {
        AlunoView.elementos.saidaJson.textContent = JSON.stringify(alunos, null, 2);
    },

    /*
     * Alterna o formulário entre modo de cadastro e modo de edição.
     */
    alterarModoEdicao(editando) {
        AlunoView.modoEdicao = editando;

        // Mostra ou esconde o botão Cancelar edição.
        AlunoView.elementos.botaoCancelar.hidden = !editando;

        // Muda o texto do botão principal.
        AlunoView.elementos.botaoSalvar.textContent = editando
            ? "Atualizar aluno"
            : "Cadastrar aluno";
    },

    /*
     * Desabilita os botões enquanto a requisição está em andamento.
     */
    alterarEstadoFormulario(processando) {
        AlunoView.elementos.botaoSalvar.disabled = processando;
        AlunoView.elementos.botaoCancelar.disabled = processando;

        if (processando) {
            AlunoView.elementos.botaoSalvar.textContent = AlunoView.modoEdicao
                ? "Atualizando..."
                : "Salvando...";
            return;
        }

        AlunoView.elementos.botaoSalvar.textContent = AlunoView.modoEdicao
            ? "Atualizar aluno"
            : "Cadastrar aluno";
    },

    /*
     * Limpa o formulário.
     */
    limparFormulario() {
        AlunoView.elementos.formulario.reset();
        AlunoView.elementos.ra.focus();
    },

    /*
     * Pede confirmação antes de excluir.
     */
    confirmarExclusao() {
        return confirm("Deseja realmente excluir este aluno?");
    },

    /*
     * Rola a página até o formulário.
     */
    irParaFormulario() {
        AlunoView.elementos.formulario.scrollIntoView({ behavior: "smooth", block: "start" });
        AlunoView.elementos.ra.focus();
    }
};
