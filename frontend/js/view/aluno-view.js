// cuida do que aparece na tela
const AlunoView = {
    configurarFormulario(funcao) {
        document.getElementById("form-aluno").addEventListener("submit", funcao);
    },

    lerDados() {
        return {
            ra: document.getElementById("ra").value,
            nome: document.getElementById("nome").value,
            email: document.getElementById("email").value,
            curso: document.getElementById("curso").value,
            turma: document.getElementById("turma").value
        };
    },

    mostrarMensagem(texto, tipo) {
        const mensagem = document.getElementById("mensagem");
        mensagem.textContent = texto;
        mensagem.className = tipo;
    },

    mostrarAlunos(alunos) {
        const tabela = document.getElementById("corpo-tabela-alunos");
        tabela.innerHTML = "";

        if (alunos.length === 0) {
            tabela.innerHTML = "<tr><td colspan='7'>Nenhum aluno cadastrado.</td></tr>";
            return;
        }

        alunos.forEach(aluno => {
            const linha = document.createElement("tr");

            const valores = [
                aluno.id,
                aluno.ra,
                aluno.nome,
                aluno.email,
                aluno.curso,
                aluno.turma,
                aluno.ativo ? "Ativo" : "Inativo"
            ];

            valores.forEach(valor => {
                const celula = document.createElement("td");
                celula.textContent = valor;
                linha.appendChild(celula);
            });

            tabela.appendChild(linha);
        });
    },

    limparFormulario() {
        document.getElementById("form-aluno").reset();
    }
};
