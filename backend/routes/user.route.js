import express from "express";
import { login, signup } from "../controller/userController.js";

const router = express.Router();

router.post("/user/signup", signup);
router.post("/user/login", login);

export default router;
