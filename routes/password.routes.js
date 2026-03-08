import express from "express";
import { generatePassword } from "../controllers/password.controller.js";
import { validatePasswordRequest } from "../middleware/password.validator.js";

const router = express.Router();

router.post("/generate-password", validatePasswordRequest, generatePassword);

export default router;
