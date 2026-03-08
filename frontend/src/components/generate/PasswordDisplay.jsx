import React from "react";
import PropTypes from "prop-types";
import Tippy from "@tippyjs/react";
import WaveLoaderInput from "../WaveLoaderInput/WaveLoaderInput"; // Adjust path if needed
import "tippy.js/dist/tippy.css"; // Ensure Tippy CSS is imported
import Swal from "sweetalert2";
// Import specific SCSS if needed, assuming styles are in Generate.scss or similar
// import './styles/PasswordDisplay.scss';
import "./styles/Generate.scss"; // Import main styles

const PasswordStrength = React.memo(({ strength }) => (
  // Add a class based on strength for potential specific styling
  <div
    className={`password-strength strength-${strength
      ?.toLowerCase()
      .replace(" ", "-")}`}
  >
    <span>{strength}</span>
  </div>
));

PasswordStrength.propTypes = {
  strength: PropTypes.string.isRequired,
};

const PasswordDisplay = ({
  displayPassword,
  strength,
  fetching,
  error,
  onGenerateClick,
  onCopyClick,
  copied, // Needed for Tippy content
}) => {
  return (
    <div className="generate-field">
      {" "}
      {/* Use existing class */}
      <div className="generate-field__input">
        {" "}
        {/* Use existing class */}
        <h4 className="password-text">
          {" "}
          {/* Use existing class */}
          {fetching ? (
            <div className="password-input">
              {" "}
              {/* Use existing class */}
              <WaveLoaderInput />
            </div>
          ) : error ? (
            <span className="error-text">
              {error}
            </span> /* Use existing or new class */
          ) : (
            <span>{displayPassword}</span>
          )}
        </h4>
        <div className="password-actions">
          {" "}
          {/* Use existing class */}
          <button type="button" className="strength-button">
            {" "}
            {/* Use existing class */}
            <PasswordStrength strength={strength} />
          </button>
          <div className="input__btns">
            {" "}
            {/* Use existing class */}
            <Tippy
              content={fetching ? "Generating..." : "Generate New Password"}
              placement="bottom"
              arrow={true} // Use boolean true
              theme="custom" // Assuming 'custom' theme is defined elsewhere
            >
              <button
                type="button"
                className="generate-btn-styling" /* Use existing class */
                onClick={onGenerateClick}
                disabled={fetching}
                aria-label="Generate New Password"
              >
                <img
                  src="/assets/images/generator_btn.png" // Use correct asset path
                  alt="" // Alt text is handled by aria-label
                  style={{ opacity: fetching ? 0.5 : 1 }}
                  className="generate-img" /* Use existing class */
                />
              </button>
            </Tippy>
            <Tippy
              content={copied ? "Copied!" : "Copy to Clipboard"}
              placement="bottom"
              arrow={true}
              theme="custom"
            >
              <button
                type="button"
                className="copy-btn-styling" /* Use existing class */
                onClick={onCopyClick}
                disabled={fetching || !displayPassword}
                aria-label="Copy Password to Clipboard"
              >
                <img
                  src="/assets/images/copy_btn.png" // Use correct asset path
                  alt=""
                  style={{ opacity: fetching || !displayPassword ? 0.5 : 1 }}
                  className="copy-img" /* Use existing class */
                />
              </button>
            </Tippy>
          </div>
        </div>
      </div>
    </div>
  );
};

PasswordDisplay.propTypes = {
  displayPassword: PropTypes.string.isRequired,
  strength: PropTypes.string.isRequired,
  fetching: PropTypes.bool.isRequired,
  error: PropTypes.string,
  onGenerateClick: PropTypes.func.isRequired,
  onCopyClick: PropTypes.func.isRequired,
  copied: PropTypes.bool.isRequired,
};

export default React.memo(PasswordDisplay);
