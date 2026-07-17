import express from "express";
import loginCustommerController from "../controller/loginCustomerController.js";


const router = express.Router();

router.route("/").post(loginCustommerController.login)

export default router;