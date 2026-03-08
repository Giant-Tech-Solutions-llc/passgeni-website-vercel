import { body, validationResult } from "express-validator";

// Validation rules for the /generate-password endpoint
export const validatePasswordRequest = [
  // Profession validation
  body("profession")
    .trim()
    .notEmpty()
    .withMessage("Profession is required.")
    .isLength({ min: 2, max: 50 })
    .withMessage("Profession must be between 2 and 50 characters."),

  // Range value validation
  body("rangeValue")
    .isInt({ min: 2, max: 6 })
    .withMessage("Range value must be an integer between 2 and 6."),

  // Separator validation
  body("separator")
    .notEmpty()
    .withMessage("Separator is required.")
    .isLength({ min: 1, max: 1 })
    .withMessage("Separator must be a single character.")
    .matches(/^[^A-Za-z0-9]$/)
    .withMessage(
      "Separator must be a single special character (non-alphanumeric)."
    ),

  // Middleware to handle validation results
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // Return only the first error message for simplicity, or format as needed
      return res.status(400).json({ error: errors.array()[0].msg });
    }
    // Convert rangeValue to number after validation passes
    req.body.rangeValue = Number(req.body.rangeValue);
    next();
  },
];
