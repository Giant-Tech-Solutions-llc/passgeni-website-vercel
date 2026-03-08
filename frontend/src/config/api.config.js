// Use environment variables provided by Vite
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"; // Default to localhost if not set

export const API_ENDPOINTS = {
  GENERATE_PASSWORD: `${API_BASE_URL}/api/generate-password`,
  // Add other endpoints here if needed
  // FEEDBACK: `${API_BASE_URL}/api/feedback`,
};

// Log the API base URL being used (optional, for debugging)
console.log(`API Base URL: ${API_BASE_URL}`);
