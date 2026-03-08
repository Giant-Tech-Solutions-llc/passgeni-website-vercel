import { showToast } from "./toastConfig";

export const MAX_GENERATIONS = 2;
const RATE_LIMIT_KEY = "passwordGenerationLimit";
const RATE_LIMIT_TIMESTAMP_KEY = "passwordGenerationResetTime";
const RESET_TIME_MS = 30 * 1000; // 30 seconds in milliseconds

export const getRateLimitInfo = () => {
  const stored = localStorage.getItem(RATE_LIMIT_KEY);
  const timestamp = localStorage.getItem(RATE_LIMIT_TIMESTAMP_KEY);

  if (!stored || !timestamp) {
    return {
      count: 0,
      isLimited: false,
      remainingTime: 0,
    };
  }

  const count = parseInt(stored);
  const resetTime = parseInt(timestamp);
  const now = Date.now();

  // Check if reset time has passed
  if (now >= resetTime) {
    // Just clear the storage without showing toast
    localStorage.removeItem(RATE_LIMIT_KEY);
    localStorage.removeItem(RATE_LIMIT_TIMESTAMP_KEY);
    return {
      count: 0,
      isLimited: false,
      remainingTime: 0,
    };
  }

  return {
    count,
    isLimited: count >= MAX_GENERATIONS,
    remainingTime: resetTime - now,
  };
};

export const incrementGenerationCount = () => {
  const { count, isLimited } = getRateLimitInfo();

  if (isLimited) return false;

  const newCount = count + 1;
  localStorage.setItem(RATE_LIMIT_KEY, newCount.toString());

  // Set reset timestamp if this is the first generation
  if (newCount === 1) {
    localStorage.setItem(
      RATE_LIMIT_TIMESTAMP_KEY,
      (Date.now() + RESET_TIME_MS).toString()
    );
  }

  return newCount < MAX_GENERATIONS;
};

// Only use this for manual resets
export const resetRateLimit = () => {
  localStorage.removeItem(RATE_LIMIT_KEY);
  localStorage.removeItem(RATE_LIMIT_TIMESTAMP_KEY);
};
