import express from "express";
import passwordRoutes from "./password.routes.js";
import feedbackRoutes from "./feedback.routes.js";

const router = express.Router();

// Password Generation routes
router.use(passwordRoutes);
router.use(feedbackRoutes);

// Health check endpoint
router.get("/health", (req, res) => {
  res.status(200).json({ status: "UP" });
});

export default router;
