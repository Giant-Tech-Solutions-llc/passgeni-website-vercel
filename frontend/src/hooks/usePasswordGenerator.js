import { useState, useCallback, useEffect, useReducer, useMemo } from "react";
import { fetchGeneratedPassword } from "../services/api.service";
import {
  processCapitalization,
  processAddNumbers,
  checkPasswordStrength,
  validateAllInputs,
} from "../utils/helpers";
import { showToast, messages } from "../utils/toastConfig";
import debounce from "lodash.debounce";
import { validateSeparator } from "../utils/helpers";
import Swal from "sweetalert2";

const DEFAULT_SEPARATOR = "-";
const INITIAL_PASSWORD = "tape-goes-product-report"; // Or generate an initial one if desired

// Reducer for managing password options state
const optionsReducer = (state, action) => {
  switch (action.type) {
    case "SET_PROFESSION":
      return { ...state, profession: action.payload };
    case "SET_RANGE_VALUE":
      // Ensure range value stays within bounds
      const value = Math.min(6, Math.max(2, Number(action.payload)));
      return { ...state, rangeValue: value };
    case "SET_SEPARATOR_INPUT": // User's raw input
      return { ...state, separatorInput: action.payload };
    case "SET_EFFECTIVE_SEPARATOR": // The validated or default separator
      return { ...state, effectiveSeparator: action.payload };
    case "TOGGLE_ADD_NUMBERS":
      return { ...state, addNumbers: !state.addNumbers };
    case "TOGGLE_CAPITALIZE":
      return { ...state, capitalizeWords: !state.capitalizeWords };
    case "RESET_OPTIONS":
      return { ...initialOptionsState }; // Define initialOptionsState outside if needed
    default:
      return state;
  }
};

const initialOptionsState = {
  profession: "",
  rangeValue: 4,
  separatorInput: "", // What user types
  effectiveSeparator: DEFAULT_SEPARATOR, // What is actually used
  addNumbers: false,
  capitalizeWords: false,
};

export const usePasswordGenerator = () => {
  const [options, dispatch] = useReducer(optionsReducer, initialOptionsState);
  const [basePassword, setBasePassword] = useState(INITIAL_PASSWORD); // Password from API
  const [displayPassword, setDisplayPassword] = useState(INITIAL_PASSWORD); // Password shown in UI
  const [strength, setStrength] = useState("Weak");
  const [fetching, setFetching] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [randomNum, setRandomNum] = useState(""); // Store the generated random number

  // --- Input Handlers using Dispatch ---
  const handleProfessionChange = useCallback((event) => {
    dispatch({ type: "SET_PROFESSION", payload: event.target.value });
  }, []);

  const handleSliderChange = useCallback((event) => {
    dispatch({ type: "SET_RANGE_VALUE", payload: event.target.value });
  }, []);

  const handleSeparatorChange = useCallback(
    (event) => {
      const value = event.target.value;
      const newSeparator = value.slice(-1); // Get the last character typed

      if (value === "") {
        // If input is cleared, reset to default
        dispatch({ type: "SET_SEPARATOR_INPUT", payload: "" });
        dispatch({
          type: "SET_EFFECTIVE_SEPARATOR",
          payload: DEFAULT_SEPARATOR,
        });

        // Immediately update the display password with default separator
        const words = basePassword.split(DEFAULT_SEPARATOR);
        const newPassword = words.join(DEFAULT_SEPARATOR);
        setDisplayPassword(newPassword);
      } else {
        // Keep track of the raw input
        dispatch({ type: "SET_SEPARATOR_INPUT", payload: newSeparator });

        // Validate the last character entered
        const validation = validateSeparator(newSeparator);
        if (validation.isValid) {
          // If valid, use it as the effective separator
          dispatch({ type: "SET_EFFECTIVE_SEPARATOR", payload: newSeparator });

          // Immediately update the display password with new separator
          const words = basePassword.split(options.effectiveSeparator);
          const newPassword = words.join(newSeparator);
          setDisplayPassword(newPassword);
        } else {
          // If invalid, show a warning but keep the last valid separator
          showToast.warning(
            validation.message || "Invalid separator character."
          );
        }
      }
    },
    [basePassword, options.effectiveSeparator]
  ); // Add dependencies

  const handleCheckboxChange = useCallback(
    (type) => () => {
      dispatch({ type });
    },
    []
  );

  // --- Update Display Password Effect ---
  useEffect(() => {
    // 1. Start with the base password
    let processedPass = basePassword;

    // Split and join with current separator to ensure consistent separator
    const words = processedPass
      .split(/-|_|@|#|\$|%|\^|&|\*|\+|=|!|~|\?|\/|\||\\/)
      .filter(Boolean);
    processedPass = words.join(options.effectiveSeparator);

    // 2. Apply capitalization
    processedPass = processCapitalization(
      options.capitalizeWords,
      processedPass,
      options.effectiveSeparator
    );

    // 3. Apply numbers
    const { passwordWithNumber, randomNum: newRandomNum } = processAddNumbers(
      options.addNumbers,
      processedPass,
      options.effectiveSeparator,
      randomNum
    );
    processedPass = passwordWithNumber;

    // 4. Update random number if changed
    if (newRandomNum !== randomNum) {
      setRandomNum(newRandomNum);
    }

    // 5. Update display password
    setDisplayPassword(processedPass);

    // 6. Recalculate strength
    setStrength(checkPasswordStrength(processedPass));
  }, [
    basePassword,
    options.capitalizeWords,
    options.addNumbers,
    options.effectiveSeparator,
    randomNum,
  ]);

  // --- Generate Password Logic ---
  const generatePassword = useCallback(async () => {
    // Prevent concurrent requests
    if (fetching) return;

    // Check specifically for profession first
    if (!options.profession.trim()) {
      await Swal.fire({
        title: "Profession Required",
        text: "Please enter your profession to generate a password",
        icon: "warning",
        confirmButtonText: "OK",
        confirmButtonColor: "#027373",
        background: "#002b2b",
        color: "#ffffff",
        customClass: {
          popup: "swal-custom-popup",
          confirmButton: "swal-custom-button",
        },
      });
      return;
    }

    // 1. Validate other inputs
    const inputValidation = validateAllInputs({
      profession: options.profession,
      separator: options.effectiveSeparator,
      rangeValue: options.rangeValue,
    });

    if (!inputValidation.isValid) {
      showToast.warning(inputValidation.message);
      setError(inputValidation.message);
      return;
    }

    // Clear previous errors and set loading state
    setError("");
    setFetching(true);

    try {
      // 2. Fetch password from API
      const result = await fetchGeneratedPassword({
        profession: options.profession,
        separator: options.effectiveSeparator,
        rangeValue: options.rangeValue,
      });

      if (result) {
        // 3. Update base password state (triggers useEffect to update display)
        setBasePassword(result.password);
        showToast.success(messages.passwordGenerated);
      } else {
        setError("Failed to generate password. Please try again.");
      }
    } catch (error) {
      console.error("Unexpected error during password generation:", error);
      setError("An unexpected error occurred.");
      showToast.error(messages.generateError);
    } finally {
      setFetching(false);
    }
  }, [
    fetching,
    options.profession,
    options.effectiveSeparator,
    options.rangeValue,
  ]);

  // Debounce the generate function to prevent rapid clicks
  const debouncedGeneratePassword = useMemo(
    () => debounce(generatePassword, 500),
    [generatePassword]
  );

  // --- Copy Logic ---
  const handleCopyClick = useCallback(() => {
    if (!displayPassword || displayPassword === INITIAL_PASSWORD) {
      showToast.warning("No password generated to copy.");
      return;
    }
    try {
      navigator.clipboard.writeText(displayPassword);
      setCopied(true);
      showToast.success(messages.passwordCopied);
      setTimeout(() => setCopied(false), 1000); // Reset copied state after 1s
    } catch (error) {
      console.error("Failed to copy password:", error);
      showToast.error(messages.copyError || "Failed to copy password.");
    }
  }, [displayPassword]);

  // --- Return state and handlers ---
  return {
    options,
    displayPassword,
    strength,
    fetching,
    copied,
    error,
    actions: {
      handleProfessionChange,
      handleSliderChange,
      handleSeparatorChange,
      handleCheckboxChange,
      generatePassword: debouncedGeneratePassword, // Use the debounced version
      handleCopyClick,
    },
  };
};
