import express from "express"
import usuarioController from "../controller/usuario.controller.js"
import validationMiddleware from "../middleware/validation.middleware.js"

const router = express.Router()

router.get("/usuarios", usuarioController.getUsuarios)
//router.get("/usuarios/:id", usuarioController.getUsuarioById)
router.post("/usuarios",validationMiddleware.validatePost, usuarioController.postUsuarios)
router.put("/usuarios/:id", usuarioController.putUsuarios)
router.patch("/usuarios/:id", usuarioController.patchUsuarios)

export default router