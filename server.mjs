import compression from "compression";
import cors from "cors";
import express from "express";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import config from "./config/index.js";
import { errorHandler } from "./middleware/errorHandler.js";
import apiLimiter from "./middleware/rateLimiter.js";
import logger from "./utils/logger.util.js";
import apiRoutes from "./routes/index.js";
import fs from "fs";

const app = express();

// Resolve __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define allowed origins
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5000",
  "https://passgeni.online",
];

// CORS configuration
app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps or curl requests) or from allowed list
      if (!origin || allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        logger.warn(`CORS: Blocked origin - ${origin}`);
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "OPTIONS"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "Accept"],
  })
);

// Enable pre-flight requests for all routes
app.options("*", cors());

// --- Body Parsing ---
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// --- Performance ---
app.use(compression()); // Compress responses

// --- Logging ---
// Skip logging for successful OPTIONS requests (pre-flight)
app.use(
  morgan("combined", {
    skip: (req, res) => req.method === "OPTIONS" && res.statusCode === 204,
    stream: logger.stream,
  })
);

// --- API Routes ---
// Apply rate limiting specifically to API routes
app.use("/api", apiLimiter);
app.use("/api", apiRoutes); // Make sure this matches your routes import

// Add error handling for API routes
app.use("/api/*", (err, req, res, next) => {
  logger.error(`API Error: ${err.message}`, { error: err.stack });
  res.status(500).json({
    status: "error",
    error: "Failed to process request. Please try again.",
  });
});

// --- Static Files ---
// Serve static assets (like CSS, JS, images) from the frontend build directory
// Assuming your Vite build output is in a 'dist' folder at the root level
// Adjust the path '../../frontend/dist' if your structure is different
const frontendBuildPath = path.join(__dirname, "..", "frontend", "dist"); // Example path
const assetsPath = path.join(frontendBuildPath, "assets");

// Check if the build directory exists before trying to serve static files
// This prevents errors if the frontend hasn't been built yet
try {
  if (fs.existsSync(frontendBuildPath)) {
    app.use(express.static(frontendBuildPath));
    app.use("/assets", express.static(assetsPath)); // Serve assets specifically

    // SPA Fallback: Serve index.html for all non-API GET requests
    // This allows React Router to handle frontend routing
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api") || req.method !== "GET") {
        return next();
      }
      // Check if the request looks like a file request
      if (path.extname(req.path).length > 0) {
        return next(); // Let express.static handle it or 404
      }
      res.sendFile(path.resolve(frontendBuildPath, "index.html"));
    });
  } else {
    logger.warn(`Frontend build directory not found at: ${frontendBuildPath}`);
    // Fallback or specific message if build dir isn't present
    app.get("/", (req, res) => {
      res.send("Backend is running. Frontend build not found.");
    });
  }
} catch (err) {
  logger.error(`Error checking/serving frontend build directory: ${err}`);
}

// --- Error Handling ---
// Centralized error handler middleware
app.use(errorHandler);

// --- Server Configuration ---
const PORT = config.app.port || 5000;
const server = app.listen(PORT, () => {
  logger.info(
    `Server running in ${config.app.env} mode at http://localhost:${PORT}`
  );
});

// --- Graceful Shutdown ---
const shutdown = (signal) => {
  logger.info(`${signal} received: Closing server gracefully...`);
  server.close(() => {
    logger.info("Server closed.");
    // Add any other cleanup here (e.g., database connections)
    process.exit(0);
  });

  // Force shutdown if server hasn't closed after a timeout
  setTimeout(() => {
    logger.warn("Server did not close in time, forcing shutdown.");
    process.exit(1);
  }, 10000); // 10 seconds timeout
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

// Unhandled Promise Rejections
process.on("unhandledRejection", (err, promise) => {
  logger.error(
    `Unhandled Rejection at: ${promise}, reason: ${err.stack || err}`
  );
  // Optionally shutdown server on unhandled rejections, but might be too aggressive
  // shutdown('unhandledRejection');
});

// Uncaught Exceptions
process.on("uncaughtException", (err) => {
  logger.error(`Uncaught Exception: ${err.stack || err}`);
  // It's generally recommended to exit after an uncaught exception
  shutdown("uncaughtException");
});

export default server; // Export for potential testing
