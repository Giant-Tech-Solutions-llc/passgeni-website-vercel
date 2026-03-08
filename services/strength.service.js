import logger from "../utils/logger.util.js";

/**
 * Calculates a basic password strength score and returns a descriptive string.
 * This is a simplified example; more sophisticated libraries (like zxcvbn) exist.
 * @param {string} password The password string to evaluate.
 * @returns {string} Strength description (e.g., "Weak", "Medium", "Strong", "Very Strong").
 */
export const calculatePasswordStrength = (password) => {
  if (!password || typeof password !== "string") {
    logger.warn("calculatePasswordStrength received invalid input");
    return "Invalid";
  }

  let score = 0;
  const length = password.length;

  // Length points
  if (length >= 8) score++;
  if (length >= 12) score++;
  if (length >= 16) score++;

  // Character type points
  let categories = 0;
  if (/[a-z]/.test(password)) categories++; // Lowercase
  if (/[A-Z]/.test(password)) categories++; // Uppercase
  if (/[0-9]/.test(password)) categories++; // Numbers
  if (/[^a-zA-Z0-9]/.test(password)) categories++; // Symbols

  if (categories >= 2) score++;
  if (categories >= 3) score++;
  if (categories >= 4) score++;

  // Determine strength based on score (adjust thresholds as needed)
  if (score <= 2) return "Weak";
  if (score <= 3) return "Medium";
  if (score <= 4) return "Strong";
  return "Very Strong"; // Score 5 or 6
};

// Example of entropy calculation (more advanced, could replace score or supplement it)
// function calculateEntropy(password) {
//   if (!password) return 0;
//   const charSet = new Set(password);
//   const poolSize = charSet.size;
//   if (poolSize <= 1) return 0; // Avoid log2(1) = 0 or log2(0) = -Infinity
//   return password.length * Math.log2(poolSize);
// }

// Example usage within this file (optional)
// const pw = "Example-Pass123";
// logger.debug(`Password: "${pw}", Strength: ${calculatePasswordStrength(pw)}, Entropy: ${calculateEntropy(pw)}`);
