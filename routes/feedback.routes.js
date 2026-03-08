// routes/routes.js
import express from "express";
import { submitUserFeedback } from "../controllers/feedback.controller.js";

const router = express.Router();

router.post("/feedback", submitUserFeedback);

export default router;
