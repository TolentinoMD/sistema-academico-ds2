# Sistema Acadêmico DS II — Versão 2.0

Projeto da disciplina Desenvolvimento para Servidores II.

**Aluno:** MICHAEL DOUGLAS ALVES TOLENTINO
**RA:** 2650832423002
**Turma:** 5° semestre

CRUD de alunos com frontend em HTML/JavaScript e backend em Node.js + Express + MySQL.

## Arquitetura do backend

Router → Controller → Service → Model (validação) + Repository (SQL) → MySQL

## Como rodar

### 1. Banco de dados

Abra o MySQL Workbench e execute o arquivo `database/schema.sql`. Ele cria o banco `sistema_academico` e a tabela `alunos`.

### 2. Backend

```
cd backend
copy .env.example .env
npm install
npm run dev
```

Antes de rodar, abra o `backend/.env` e coloque a senha do seu MySQL em `DB_PASSWORD`. O `.env` não vai para o GitHub.

Se tudo estiver certo, o terminal mostra:

```
Conexão com o MySQL realizada com sucesso.
Servidor disponível em http://localhost:3000
```

### 3. Frontend

Com o backend rodando, abra `frontend/index.html` com o Live Server no VS Code.

## Endpoints

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | /api/health | Verificar o servidor |
| GET | /api/alunos | Listar os alunos |
| GET | /api/alunos/:id | Consultar um aluno |
| POST | /api/alunos | Cadastrar um aluno |
| PUT | /api/alunos/:id | Atualizar um aluno |
| DELETE | /api/alunos/:id | Excluir um aluno |

Exemplo de JSON para cadastrar ou atualizar:

```json
{
  "ra": "2026001",
  "nome": "Marcos Costa",
  "email": "marcos.costa@email.com",
  "curso": "DSM",
  "turma": "2º semestre"
}
```

Respostas de erro: 400 (dados inválidos), 404 (aluno não encontrado), 409 (RA já cadastrado).

Os dados ficam salvos no MySQL, então continuam lá depois que o servidor reinicia.

## Insomnia

A coleção exportada está em `docs/insomnia`.

## Evidências

Os prints estão em `docs/evidencias`.
