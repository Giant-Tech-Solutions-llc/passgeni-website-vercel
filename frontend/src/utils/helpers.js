/**
 * Capitalizes or lowercases each word in the password based on the flag.
 * Handles potential empty strings from splitting.
 * @param {boolean} shouldCapitalize - If true, capitalize the first letter of each word.
 * @param {string} password - The password string.
 * @param {string} separator - The separator used in the password.
 * @returns {string} - The processed password string.
 */
export const processCapitalization = (
  shouldCapitalize,
  password,
  separator
) => {
  if (!password || !separator) return password || "";
  try {
    // Use a more flexible split to handle any previous separator
    const words = password
      .split(/-|_|@|#|\$|%|\^|&|\*|\+|=|!|~|\?|\/|\||\\/)
      .filter(Boolean);
    const processedWords = words.map((word) => {
      if (!word) return "";
      if (shouldCapitalize) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      } else {
        return word.toLowerCase();
      }
    });
    return processedWords.join(separator);
  } catch (error) {
    console.error("Error processing capitalization:", error);
    return password;
  }
};

/**
 * Adds a random 3-digit number to the end of a password string.
 * @param {boolean} shouldAddNumbers - If true, add numbers.
 * @param {string} password - The password string.
 * @param {string} separator - The separator to use before the number.
 * @param {string} existingRandomNum - Optional existing random number string.
 * @returns {{passwordWithNumber: string, randomNum: string}} - Object containing the modified password and the random number used.
 */
export const processAddNumbers = (
  shouldAddNumbers,
  password,
  separator,
  existingRandomNum = ""
) => {
  if (!password || !separator)
    return { passwordWithNumber: password || "", randomNum: "" };

  let randomNum = existingRandomNum;
  let passwordWithNumber = password;

  if (shouldAddNumbers) {
    if (!randomNum) {
      // Generate a new random number only if needed
      randomNum = Math.floor(Math.random() * 900 + 100).toString();
    }
    // Ensure the number is appended correctly, even if the base password changes
    // Remove any previous number first before appending the current one
    const parts = password.split(separator);
    // Check if the last part looks like our 3-digit number
    if (parts.length > 1 && /^\d{3}$/.test(parts[parts.length - 1])) {
      passwordWithNumber = parts.slice(0, -1).join(separator); // Remove last part
    } else {
      passwordWithNumber = password; // No number found, use as is
    }
    passwordWithNumber = `${passwordWithNumber}${separator}${randomNum}`;
  } else {
    // If numbers shouldn't be added, remove any existing number
    const parts = password.split(separator);
    if (parts.length > 1 && /^\d{3}$/.test(parts[parts.length - 1])) {
      passwordWithNumber = parts.slice(0, -1).join(separator);
    } else {
      passwordWithNumber = password; // No number found
    }
    randomNum = ""; // Clear the random number state
  }

  return { passwordWithNumber, randomNum };
};

/**
 * Calculates the entropy of the password. Used for strength calculation.
 * @param {string} password
 * @returns {number}
 */
const calculateEntropy = (password) => {
  if (!password || typeof password !== "string") return 0;
  const uniqueChars = new Set(password);
  const poolSize = uniqueChars.size;
  // Avoid log2(0) or log2(1) issues
  return poolSize > 1 ? password.length * Math.log2(poolSize) : 0;
};

/**
 * Checks password strength based on length, character variety, and entropy.
 * Simplified logic compared to zxcvbn, but provides decent feedback.
 * @param {string} password
 * @returns {string} Strength description ("Weak", "Medium", "Strong", "Very Strong")
 */
export const checkPasswordStrength = (password) => {
  if (!password || typeof password !== "string") return "Invalid";

  const length = password.length;
  const entropy = calculateEntropy(password);
  let score = 0;

  // Basic checks
  if (length < 8) return "Weak";
  if (length >= 8) score++;
  if (length >= 12) score++;

  // Character variety
  let variety = 0;
  if (/[a-z]/.test(password)) variety++;
  if (/[A-Z]/.test(password)) variety++;
  if (/[0-9]/.test(password)) variety++;
  if (/[^A-Za-z0-9]/.test(password)) variety++; // Symbols

  if (variety >= 2) score++;
  if (variety >= 3) score++;

  // Entropy bonus
  if (entropy >= 40) score++; // Decent entropy
  if (entropy >= 60) score++; // Strong entropy

  // Determine strength based on score
  if (score <= 2) return "Weak";
  if (score <= 3) return "Medium";
  if (score <= 4) return "Strong";
  return "Very Strong"; // Score 5+
};

// --- Input Validation Helpers ---

/**
 * Validates the profession input.
 * @param {string} profession
 * @returns {{ isValid: boolean, message: string }}
 */
export const validateProfession = (profession) => {
  const trimmedProfession = profession?.trim();
  if (!trimmedProfession) {
    return { isValid: false, message: "Profession is required." };
  }
  if (trimmedProfession.length < 2) {
    return {
      isValid: false,
      message: "Profession must be at least 2 characters.",
    };
  }
  if (trimmedProfession.length > 50) {
    return { isValid: false, message: "Profession max 50 characters." };
  }
  return { isValid: true, message: "" };
};

/**
 * Validates the separator input. Allows only single, non-alphanumeric characters.
 * @param {string} separator
 * @returns {{ isValid: boolean, message: string }}
 */
export const validateSeparator = (separator) => {
  const separatorRegex = /^[-_@#$%^&*+=!~?\/|\\]$/; // Updated regex for allowed separators
  if (!separator) {
    return { isValid: false, message: "Separator is required." };
  }
  if (separator.length !== 1 || !separatorRegex.test(separator)) {
    return {
      isValid: false,
      message: "Separator must be a special character (e.g., -, _, !).",
    };
  }
  return { isValid: true, message: "" };
};

/**
 * Validates the range value input.
 * @param {number | string} value
 * @returns {{ isValid: boolean, message: string }}
 */
export const validateRangeValue = (value) => {
  const numericRange = Number(value);
  if (isNaN(numericRange) || numericRange < 2 || numericRange > 6) {
    return { isValid: false, message: "Words must be between 2 and 6." };
  }
  return { isValid: true, message: "" };
};

/**
 * Validates all inputs for the password generation form.
 * @param {object} params - Contains profession, separator, rangeValue.
 * @returns {{ isValid: boolean, message: string }} - Overall validity and the first error message if invalid.
 */
export const validateAllInputs = ({ profession, separator, rangeValue }) => {
  const profValidation = validateProfession(profession);
  if (!profValidation.isValid) return profValidation;

  const sepValidation = validateSeparator(separator);
  if (!sepValidation.isValid) return sepValidation;

  const rangeValidation = validateRangeValue(rangeValue);
  if (!rangeValidation.isValid) return rangeValidation;

  return { isValid: true, message: "" };
};
