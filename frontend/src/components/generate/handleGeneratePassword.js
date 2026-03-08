import { API_ENDPOINTS } from "../../config/api.config";
import { capitalizeWords } from "./helper.js";
import { showToast } from "../../utils/toastConfig";

const handleGeneratePassword = async ({
  profession,
  separator,
  rangeValue,
  setRawPassword,
  setBaseSeparator,
  setStrength,
  setFetching,
  setHasGenerated,
  setError,
  isCapitalize,
}) => {
  try {
    // Use the local API during development
    const apiUrl = import.meta.env.DEV
      ? "http://localhost:5000/api/generate-password"
      : API_ENDPOINTS.GENERATE_PASSWORD;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        profession: profession.trim(),
        separator,
        rangeValue: Number(rangeValue),
      }),
      credentials: "include",
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      const errorMessage =
        data.error || `Password generation failed (${response.status})`;
      throw new Error(errorMessage);
    }

    const data = await response.json();

    if (!data.password) {
      throw new Error("No password received from the server");
    }

    const processedPassword = capitalizeWords(
      isCapitalize,
      data.password,
      separator
    );

    setRawPassword(processedPassword);
    setBaseSeparator(separator);
    setStrength(data.strength || "Weak");
    setHasGenerated(true);

    return processedPassword;
  } catch (error) {
    console.error("Password generation error:", error);
    setError(error.message || "Failed to generate password");
    throw error;
  }
};

export default handleGeneratePassword;
