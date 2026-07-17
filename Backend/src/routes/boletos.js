import express from "express";
import boletosController from "../controller/boletosController.js";
import {validateAuthCookie} from "../middleware/authMiddleware.js"


const router = express.Router();

router.route("/")
.get(validateAuthCookie(["admin"]), boletosController.getBoletos)

router.route("/id")
.put(validateAuthCookie(["customer", "admin"]), boletosController.updateBoletos)
.delete(validateAuthCookie(["admin"]),boletosController.deleteBoletos)

export default router;