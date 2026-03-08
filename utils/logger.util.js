// utils/logger.util.js
import winston from "winston";
import config from "../config/index.js";

const logLevels = {
  fatal: 0,
  error: 1,
  warn: 2,
  info: 3,
  debug: 4,
  trace: 5,
};

const logger = winston.createLogger({
  levels: logLevels, // Explicitly define levels
  level: config.app.env === "development" ? "debug" : "info",
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.errors({ stack: true }), // Capture stack traces
    winston.format.splat(),
    winston.format.json() // Output logs in JSON format for better parsing
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple() // Simpler format for console output
      ),
      level: "debug", // Show debug and above in console in dev
    }),
    new winston.transports.File({ filename: "logs/error.log", level: "error" }),
    new winston.transports.File({ filename: "logs/combined.log" }),
  ],
});

// Stream for Morgan (keep as is or adjust format if needed)
logger.stream = {
  write: (message) => {
    logger.info(message.trim());
  },
};

export default logger;
