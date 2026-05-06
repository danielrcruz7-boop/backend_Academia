import { verificarToken } from "../middlewares/authMiddlewares.js"
import { Router } from "express";
import * as treinoController from "../controllers/treinoController";

import { listarTreino } from "../controllers/treinoController";
import { criar } from "../controllers/treinoController.js";
import { atualizarTreinoPorId } from "../controllers/treinoController";
import { deletarTreinoPorId } from "../controllers/treinoController.js"

const router = Router();

router.get("/", verificarToken, listarTreino);
router.post("/", verificarToken, criar);
router.put("/:id", verificarToken, atualizarTreinoPorId);
router.delete("/:id", verificarToken, deletarTreinoPorId);

export default router;