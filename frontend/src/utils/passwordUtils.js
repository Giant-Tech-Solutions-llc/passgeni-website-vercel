export const STRENGTH_LEVELS = {
  WEAK: { level: "weak", color: "text-red-500 bg-red-100" },
  MEDIUM: { level: "medium", color: "text-yellow-500 bg-yellow-100" },
  STRONG: { level: "strong", color: "text-green-500 bg-green-100" },
  VERY_STRONG: { level: "very strong", color: "text-emerald-500 bg-emerald-100" },
  UNBREAKABLE: { level: "unbreakable", color: "text-blue-500 bg-blue-100" },
  UNIQUE: { level: "unique", color: "text-purple-500 bg-purple-100" },
};

export const calculatePasswordStrength = (password) => {
  if (!password) return STRENGTH_LEVELS.WEAK.level;

  const criteria = {
    length: password.length >= 8,
    hasNumbers: /\d/.test(password),
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(criteria).filter(Boolean).length;

  if (score <= 2) return STRENGTH_LEVELS.WEAK.level;
  if (score === 3) return STRENGTH_LEVELS.MEDIUM.level;
  if (score === 4) return STRENGTH_LEVELS.STRONG.level;
  if (score === 5) return STRENGTH_LEVELS.VERY_STRONG.level;
  return STRENGTH_LEVELS.UNBREAKABLE.level;
};

export const isValidSeparator = (char) => {
  const allowedRegex = /^[-,_!@#$%^&*()_+{}\[\]:;<>,.?~\\\/]$/;
  return allowedRegex.test(char);
};