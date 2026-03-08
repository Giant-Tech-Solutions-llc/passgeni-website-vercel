// logger.js
import log from "loglevel";

// Configure loglevel
log.setLevel("info"); // Set the default log level. Options: 'trace', 'debug', 'info', 'warn', 'error', 'silent'

// Customize the logger if needed
log.setLevel(process.env.NODE_ENV === "production" ? "warn" : "debug");

// Example log messages
log.info("This is an info message");
log.warn("This is a warning message");
log.error("This is an error message");

export default log;

// Stream example for integration
export const stream = {
  write: (message) => log.info(message.trim()), // Stream method for writing logs
};
