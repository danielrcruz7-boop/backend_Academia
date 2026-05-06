import { verificarToken } from "../middlewares/authMiddlewares.js"
import { Router } from "express";
import * as instrutorController from "../controllers/instrutorController.js";

import { listarInstrutor } from "../controllers/instrutorController.js";
import { criar } from "../controllers/instrutorController.js";
import { atualizarInstrutorPorId } from "../controllers/instrutorController.js";
import { deletarInstrutorPorId } from "../controllers/instrutorController.js"

const router = Router();

router.get("/", verificarToken, listarInstrutor);
router.post("/", verificarToken, criar);
router.put("/:id", verificarToken, atualizarInstrutorPorId);
router.delete("/:id", verificarToken, deletarInstrutorPorId);

export default router;