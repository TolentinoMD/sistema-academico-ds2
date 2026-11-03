# Sistema Acadêmico DS II

Projeto da disciplina Desenvolvimento para Servidores II.

**Aluno:** MICHAEL DOUGLAS ALVES TOLENTINO
**RA:** 2650832423002
**Turma:** 5° semestre

## Como rodar o backend

```
cd backend
npm install
npm run dev
```

O servidor roda em http://localhost:3000

## Como rodar o frontend

Com o backend rodando, abrir o arquivo `frontend/index.html` com o Live Server no VS Code.

## Endpoints

- `GET /api/health` - verifica se o servidor está funcionando
- `GET /api/alunos` - lista os alunos cadastrados
- `POST /api/alunos` - cadastra um aluno

Exemplo de JSON para cadastrar:

```json
{
  "ra": "2026001",
  "nome": "Marcos Costa",
  "email": "marcos.costa@email.com",
  "curso": "SI",
  "turma": "2º semestre"
}
```

Se cadastrar um RA que já existe, a API retorna 409 Conflict.

Os dados ficam em memória, então quando o servidor reinicia a lista fica vazia.

## Insomnia

A coleção exportada do Insomnia está em `docs/insomnia`.

## Evidências

Os prints estão na pasta `docs/evidencias`.