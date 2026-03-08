// helpers/helpers.js

/**
 * Adds a random 3-digit number to the end of a password string,
 * separated by the specified separator.
 * @param {string} currentPassword
 * @param {string} separator
 * @returns {string}
 */
export const addNumbersToPassword = (currentPassword, separator) => {
  if (!currentPassword) return currentPassword;
  const randomNumber = Math.floor(Math.random() * 900 + 100);
  return `${currentPassword}${separator}${randomNumber}`;
};

/**
 * Capitalizes or lowercases each word in the password based on the flag.
 * @param {boolean} isCapitalize - If true, capitalize the first letter of each word.
 * @param {string} currentPassword
 * @param {string} separator
 * @returns {string}
 */
export const capitalizeWords = (isCapitalize, currentPassword, separator) => {
  if (!currentPassword) return currentPassword;
  const words = currentPassword.split(separator);
  const processedWords = isCapitalize
    ? words.map((word) =>
        word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ""
      )
    : words.map((word) => word.toLowerCase());
  return processedWords.join(separator);
};

/**
 * Calculates the entropy of the password.
 * @param {string} password
 * @returns {number}
 */
const calculateEntropy = (password) => {
  if (typeof password !== "string") password = String(password);
  const uniqueChars = new Set(password);
  return uniqueChars.size > 1
    ? Math.log2(uniqueChars.size) * password.length
    : 0;
};

/**
 * Checks password strength based on various criteria.
 * @param {string} password
 * @returns {string}
 */
export const checkPasswordStrength = (password) => {
  if (typeof password !== "string") password = String(password);
  let strengthScore = 0;
  const entropy = calculateEntropy(password);

  if (password.length >= 8) strengthScore++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strengthScore++;
  if (/[0-9]/.test(password)) strengthScore++;
  if (/[^a-zA-Z0-9]/.test(password)) strengthScore++;
  if (password.length >= 12) strengthScore++;
  if (entropy >= 60) strengthScore++;

  if (strengthScore >= 6) return "Unbreakable";
  if (strengthScore >= 5 && entropy >= 60) return "Unbreakable";
  if (strengthScore >= 5 && entropy >= 40) return "Very Strong";
  if (strengthScore >= 5 && entropy >= 20) return "Strong";
  if (strengthScore >= 5 && entropy >= 10) return "Medium";
  if (strengthScore >= 5) return "Extremely Strong";
  if (strengthScore >= 4) return "Strong";
  if (strengthScore >= 3) return "Medium";
  return "Weak";
};

/**
 * Validates the profession input.
 * @param {string} profession
 * @returns {object} { isValid: boolean, message: string }
 */
export const isValidProfession = (profession) => {
  if (!profession?.trim()) {
    return { isValid: false, message: "Profession is required." };
  }
  if (profession.length < 2) {
    return {
      isValid: false,
      message: "Profession must be at least 2 characters long.",
    };
  }
  if (profession.length > 50) {
    return {
      isValid: false,
      message: "Profession cannot be more than 50 characters long.",
    };
  }
  return { isValid: true, message: "" };
};

/**
 * Validates the separator input.
 * @param {string} separator
 * @returns {object} { isValid: boolean, message: string }
 */
export const isValidSeparator = (separator) => {
  const separatorRegex = /^[^A-Za-z0-9]$/;
  if (!separator) {
    return { isValid: false, message: "Separator is required." };
  }
  if (!separatorRegex.test(separator)) {
    return {
      isValid: false,
      message: "Invalid separator. Please provide a single special character.",
    };
  }
  return { isValid: true, message: "" };
};

export const isValidRangeValue = (value) => {
  const numericRange = Number(value);
  if (isNaN(numericRange) || numericRange < 2 || numericRange > 6) {
    return {
      isValid: false,
      message: "Range value must be between 2 and 6 words.",
    };
  }
  return { isValid: true, message: "" };
};
