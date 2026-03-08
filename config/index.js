// config/index.js
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const getConfigValue = (envVar, defaultValue, parser = String) => {
  const value = process.env[envVar];

  if (value === undefined || value === null || value === "") {
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(`Missing required environment variable: ${envVar}`);
  }

  try {
    return parser(value);
  } catch (error) {
    throw new Error(
      `Invalid value for ${envVar} (Value: '${value}'): ${error.message}`
    );
  }
};

const parsedCorsOrigins = getConfigValue(
  "CORS_ORIGINS",
  "http://localhost:5173",
  (val) => val.split(",").map((origin) => origin.trim())
);

const config = {
  app: {
    port: getConfigValue("PORT", 5000, Number),
    env: getConfigValue("NODE_ENV", "development"),
  },
  openAI: {
    apiKey: getConfigValue("OPENAI_API_KEY"),
    model: getConfigValue("OPENAI_MODEL", "gpt-3.5-turbo-instruct"), // More common default model
    maxTokens: getConfigValue("OPENAI_MAX_TOKENS", 100, Number), // Increased default max tokens
  },
  email: {
    host: getConfigValue("EMAIL_HOST", "smtp.example.com"), // More generic default
    port: getConfigValue("EMAIL_PORT", 587, Number),
    secure: getConfigValue(
      "EMAIL_SECURE",
      false,
      (val) => val.toLowerCase() === "true"
    ),
    user: getConfigValue("EMAIL_USER", "noreply@example.com"),
    password: getConfigValue("EMAIL_PASSWORD", ""),
  },
  rateLimit: {
    windowMs: getConfigValue("RATE_LIMIT_WINDOW_MS", 15 * 60 * 1000, Number),
    max: getConfigValue("RATE_LIMIT_MAX", 100, Number),
  },
  cors: {
    origins: parsedCorsOrigins,
  },
  rateLimit: {
    windowMs: getConfigValue("RATE_LIMIT_WINDOW_MS", 15 * 60 * 1000, Number), // Default 15 minutes
    max: getConfigValue("RATE_LIMIT_MAX", 100, Number), // Default max requests per window
  },
};

export default config;
