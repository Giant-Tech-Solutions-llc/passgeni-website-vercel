import { API_ENDPOINTS } from "../config/api.config.js";
import { showToast, messages } from "../utils/toastConfig.js"; // Assuming toastConfig is set up

/**
 * Fetches a password from the backend API.
 * @param {object} params - The parameters for password generation.
 * @param {string} params.profession - The user's profession.
 * @param {string} params.separator - The desired separator character.
 * @param {number} params.rangeValue - The number of words required.
 * @returns {Promise<{password: string, strength: string} | null>} - The generated password and strength, or null on failure.
 */
export const fetchGeneratedPassword = async ({
  profession,
  separator,
  rangeValue,
}) => {
  const requestUrl = API_ENDPOINTS.GENERATE_PASSWORD;
  const requestBody = {
    profession: profession.trim(), // Ensure trimmed before sending
    separator,
    rangeValue: Number(rangeValue), // Ensure it's a number
  };

  // --- Debug Log 1: Log Request Details ---
  console.debug(
    `[fetchGeneratedPassword] Attempting to fetch from: ${requestUrl}`
  );
  console.debug(
    `[fetchGeneratedPassword] Request Body:`,
    JSON.stringify(requestBody, null, 2) // Pretty print JSON
  );

  try {
    const response = await fetch(requestUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(requestBody),
      // Include credentials if your backend CORS setup requires it and handles cookies/sessions
      // credentials: "include",
    });

    // --- Debug Log 2: Log Raw Response Status ---
    console.debug(
      `[fetchGeneratedPassword] Raw response received. Status: ${response.status}, OK: ${response.ok}`
    );
    // Optional: Log response headers if needed for deep debugging
    // console.debug('[fetchGeneratedPassword] Response Headers:', Object.fromEntries(response.headers.entries()));

    // Attempt to parse JSON regardless of status, as error responses often have bodies
    let data;
    try {
      data = await response.json();
      // --- Debug Log 3: Log Parsed Response Body ---
      console.debug(
        `[fetchGeneratedPassword] Parsed response data:`,
        JSON.stringify(data, null, 2)
      );
    } catch (jsonError) {
      // --- Debug Log 4: Log JSON Parsing Error ---
      console.error(
        `[fetchGeneratedPassword] Failed to parse response JSON. Status: ${response.status}`,
        jsonError
      );
      // Handle cases where the response is not JSON (e.g., HTML error page)
      // You might want to read response.text() here for more context
      const textResponse = await response
        .text()
        .catch(() => "Could not read text response");
      console.error(`[fetchGeneratedPassword] Response Text:`, textResponse);
      showToast.error(
        `Received non-JSON response from server (Status: ${response.status})`
      );
      return null; // Indicate failure
    }

    if (!response.ok) {
      // Use error message from backend if available, otherwise provide a default
      const errorMessage =
        data?.error || `API Error: ${response.status} ${response.statusText}`;
      // Keep the existing error log for API errors
      console.error("[fetchGeneratedPassword] API Error Data:", data);
      showToast.error(errorMessage); // Show specific error to user
      return null; // Indicate failure
    }

    if (!data || !data.password) {
      // Check if data exists before accessing password
      // --- Error Log 5: Log Missing Password in Successful Response ---
      console.error(
        "[fetchGeneratedPassword] API response OK, but missing 'password' field in data:",
        data
      );
      throw new Error(
        "No password received from the server despite OK status."
      );
    }

    // --- Debug Log 6: Log Successful Result ---
    const result = {
      password: data.password,
      strength: data.strength || "Medium", // Default strength if backend doesn't provide it
    };
    console.debug(
      "[fetchGeneratedPassword] Successfully processed response:",
      result
    );

    return result;
  } catch (error) {
    // --- Error Log 7: Log Network or Other Fetch Errors ---
    // Differentiate between API errors (handled above) and network/unexpected errors
    if (error instanceof TypeError) {
      // Often indicates network issues
      console.error(
        "[fetchGeneratedPassword] Network error or fetch configuration issue:",
        error
      );
      showToast.error("Network error. Please check your connection.");
    } else {
      // General catch-all for other unexpected errors during the fetch/processing
      console.error("[fetchGeneratedPassword] Unexpected fetch error:", error);
      showToast.error(messages.generateError); // Show generic error
    }
    return null; // Indicate failure
  }
};

// Add other API service functions here (e.g., submitFeedback) if needed
