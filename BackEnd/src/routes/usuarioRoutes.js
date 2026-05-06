import { Router } from "express";

import { listarUsuarios } from "../controllers/usuarioController.js";
import { verificarToken } from "../middlewares/authMiddlewares.js"
import { criar } from "../controllers/usuarioController.js";
import { deletarUsuarioPorId } from "../controllers/usuarioController.js";
import { atualizarUsuarioPorId } from "../controllers/usuarioController.js";

const router = Router();

router.get("/", verificarToken, listarUsuarios);
router.post("/", verificarToken, criar);
router.put("/:id", verificarToken, atualizarUsuarioPorId)
router.delete("/:id", verificarToken, deletarUsuarioPorId)


export default router;