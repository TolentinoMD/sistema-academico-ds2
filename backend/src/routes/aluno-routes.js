import express from "express";
import AlunoController from "../controller/aluno-controller.js";

const router = express.Router();

// GET /api/alunos - lista os alunos
router.get("/", AlunoController.listar);

// GET /api/alunos/:id - consulta um aluno pelo ID
router.get("/:id", AlunoController.buscarPorId);

// POST /api/alunos - cadastra um aluno
router.post("/", AlunoController.cadastrar);

// PUT /api/alunos/:id - atualiza um aluno
router.put("/:id", AlunoController.atualizar);

// DELETE /api/alunos/:id - exclui um aluno
router.delete("/:id", AlunoController.remover);

export default router;
