import logger from "../utils/logger.util.js";
import config from "../config/index.js";

export const errorHandler = (err, req, res, next) => {
  // Log the error internally
  logger.error(
    `${err.status || 500} - ${err.message} - ${req.originalUrl} - ${
      req.method
    } - ${req.ip}`,
    { stack: err.stack }
  );

  // Determine status code
  const statusCode = err.status || err.statusCode || 500; // Use err.status or err.statusCode if available

  // Determine user-facing message
  let message = "An unexpected error occurred.";
  if (statusCode < 500) {
    // For client errors (4xx), use the error message directly if it's safe
    message = err.message || "Bad Request";
  } else if (config.app.env !== "production") {
    // In development, provide more details
    message = err.message || "Internal Server Error";
  }
  // Allow overriding user message
  if (err.userMessage) {
    message = err.userMessage;
  }

  // Send the response
  res.status(statusCode).json({
    status: "error",
    error: message,
    // Optionally include stack trace in development
    ...(config.app.env === "development" && { stack: err.stack }),
  });
};
