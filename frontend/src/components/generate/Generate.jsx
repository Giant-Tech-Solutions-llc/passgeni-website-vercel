import React, { useState } from "react"; // Removed unused imports like useEffect, useCallback
import { ToastContainer } from "react-toastify";
import { Link } from "react-router-dom"; // Keep if used
import { toastContainerConfig } from "../../utils/toastConfig"; // Adjust path
import { usePasswordGenerator } from "../../hooks/usePasswordGenerator"; // Adjust path
import PasswordDisplay from "./PasswordDisplay";
import PasswordControls from "./PasswordControls";
import PasswordOptions from "./PasswordOptions";
import FeedbackSection from "../FeedbackSection/FeedbackSection.jsx"; // Adjust path
import "react-toastify/dist/ReactToastify.css";
// Import main SCSS and specific ones if they exist
import "./styles/_swal.scss"; // Keep if used by Feedback or other parts
import "./styles/Generate.scss"; // Keep main style

const Generate = () => {
  // Use the custom hook to manage state and logic
  const {
    options,
    displayPassword,
    strength,
    fetching,
    copied,
    error,
    actions,
  } = usePasswordGenerator();

  // Modal state still managed here if specific to this top-level component
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Removed local state variables now managed by the hook:
  // pass, basePassword, strength, fetching, copied, error, rangeValue,
  // separator, separatorInput, profession, addNumbers, capitalizeWordsState,
  // randomNum, hasGenerated, rateLimitInfo (client-side enforcement removed)

  // Removed handler functions now encapsulated in the hook:
  // handleSliderChange, handleCheckboxChange, updatePasswordWithSeparator,
  // handleSeparatorChange, handleProfessionChange, handleCopyClick,
  // handleRateLimitExceeded, generatePassword, debouncedGenerate

  // Removed useEffect hooks now handled within the hook

  // Removed client-side rate limit display logic - rely on backend
  // const remainingGenerations = ...;

  return (
    <div className="generate" id="generator">
      {" "}
      {/* Use existing class */}
      <ToastContainer {...toastContainerConfig} />
      <div className="max__width generate__container">
        {" "}
        {/* Use existing class */}
        <h2>
          Instantly generate the Strongest Password
          <br /> with the <span className="passgeni">PassGeni</span> online tool{" "}
          {/* Use existing class */}
        </h2>
        <div className="detail">
          {" "}
          {/* Use existing class */}
          {/* Password Display and Actions */}
          <PasswordDisplay
            displayPassword={displayPassword}
            strength={strength}
            fetching={fetching}
            error={error}
            onGenerateClick={actions.generatePassword}
            onCopyClick={actions.handleCopyClick}
            copied={copied}
          />
          {/* Password Controls (Slider, Inputs) */}
          <PasswordControls
            rangeValue={options.rangeValue}
            onSliderChange={actions.handleSliderChange}
            profession={options.profession}
            onProfessionChange={actions.handleProfessionChange}
            separatorInput={options.separatorInput}
            onSeparatorChange={actions.handleSeparatorChange}
          />
          {/* Additional Options (Checkboxes) */}
          <PasswordOptions
            addNumbers={options.addNumbers}
            capitalizeWords={options.capitalizeWords}
            onCheckboxChange={actions.handleCheckboxChange}
          />
          {/* Link to Random Generator */}
          <h3
            style={{ color: "white", marginTop: "3rem", textAlign: "center" }}
          >
            Need something even stronger? Try our{" "}
            <Link
              to={"/random-password"}
              style={{ color: "#A9D9D0", textDecoration: "underline" }}
            >
              Random Password Generator!
            </Link>
          </h3>
          {/* Feedback Section */}
          <FeedbackSection
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
          />
        </div>
      </div>
    </div>
  );
};

export default Generate;
