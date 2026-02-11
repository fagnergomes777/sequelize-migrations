import { Router } from "express";
import { ClienteController } from "../controller/cliente.controller.js";

const router = Router();

router.post("/", ClienteController.criar);
router.get("/", ClienteController.listar);
router.get("/:id", ClienteController.buscarPorId);
router.put("/:id", ClienteController.atualizar);
router.delete("/:id", ClienteController.remover);

export { router as clienteRouter };