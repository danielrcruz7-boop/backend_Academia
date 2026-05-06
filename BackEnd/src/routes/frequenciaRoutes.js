import { verificarToken } from "../middlewares/authMiddlewares.js"
import { Router } from "express";
import * as frequenciaController from "../controllers/frequenciaController.js";

import { listarFrequencia } from "../controllers/frequenciaController.js";
import { criar } from "../controllers/frequenciaController.js";
import { atualizarFrequenciaPorId } from "../controllers/frequenciaController.js";
import { deletarFrequenciaPorId } from "../controllers/frequenciaController.js"

const router = Router();

router.get("/", verificarToken, listarFrequencia);
router.post("/", verificarToken, criar);
router.put("/:id", verificarToken, atualizarFrequenciaPorId);
router.delete("/:id", verificarToken, deletarFrequenciaPorId);

export default router;