import { verificarToken } from "../middlewares/authMiddlewares.js"
import { Router } from "express";
import * as alunosController from "../controllers/alunoController.js";

import { listarAlunos } from "../controllers/alunoController.js";
import { criar } from "../controllers/alunoController.js";
import { atualizarAlunosPorId } from "../controllers/alunoController.js";
import { deletarAlunosPorId } from "../controllers/alunoController.js"

const router = Router();

router.get("/", verificarToken, listarAlunos);
router.post("/", verificarToken, criar);
router.put("/:id", verificarToken, atualizarAlunosPorId);
router.delete("/:id", verificarToken, deletarAlunosPorId);

export default router;