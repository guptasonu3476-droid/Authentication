import { Router } from "express";
import * as authController from "../controller/auth.controller.js"

const authrouter = Router();

authrouter.post("/register", authController.registerUser);

authrouter.post("/login", authController.loginUser);

authrouter.get("/me", authController.getCurrentUser);


export default authrouter;