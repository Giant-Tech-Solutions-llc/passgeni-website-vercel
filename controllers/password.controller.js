import { generatePasswordService } from "../services/openai.service.js";
import { calculatePasswordStrength } from "../services/strength.service.js";
import logger from "../utils/logger.util.js";

export const generatePassword = async (req, res, next) => {
  const { profession, rangeValue, separator } = req.body;

  try {
    // Input validation
    if (!profession || !rangeValue || !separator) {
      return res.status(400).json({
        status: "error",
        error: "Missing required fields",
      });
    }

    // Validate rangeValue
    const numRangeValue = Number(rangeValue);
    if (isNaN(numRangeValue) || numRangeValue < 2 || numRangeValue > 6) {
      return res.status(400).json({
        status: "error",
        error: "Range value must be between 2 and 6",
      });
    }

    logger.info(`Generating password for profession: ${profession}`);

    const basePassword = await generatePasswordService({
      profession: profession.trim(),
      rangeValue: numRangeValue,
      separator,
    });

    const strength = calculatePasswordStrength(basePassword);

    return res.status(200).json({
      status: "success",
      password: basePassword,
      strength,
    });
  } catch (error) {
    logger.error(`Password generation error: ${error.message}`);

    // More specific error responses
    if (error.message.includes("Rate limit")) {
      return res.status(429).json({
        status: "error",
        error: "Too many requests. Please try again later.",
      });
    }

    if (error.message.includes("Network error")) {
      return res.status(503).json({
        status: "error",
        error: "Service temporarily unavailable. Please try again.",
      });
    }

    return res.status(500).json({
      status: "error",
      error: "Failed to generate password. Please try again.",
    });
  }
};
