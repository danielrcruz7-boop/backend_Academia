import { verificarToken } from "../middlewares/authMiddlewares.js"
import { Router } from "express";
import * as treinoController from "../controllers/planosController.js";

import { listarPlano } from "../controllers/planosController.js";
import { criar } from "../controllers/planosController.js";
import { atualizarPlanoPorId } from "../controllers/planosController.js";
import { deletarPlanoPorId } from "../controllers/planosController.js"

const router = Router();

router.get("/", verificarToken, listarPlano);
router.post("/", verificarToken, criar);
router.put("/:id", verificarToken, atualizarPlanoPorId);
router.delete("/:id", verificarToken, deletarPlanoPorId);

export default router;