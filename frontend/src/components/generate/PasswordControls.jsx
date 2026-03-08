import React from "react";
import PropTypes from "prop-types";
// import './styles/PasswordControls.scss'; // Import specific styles if needed
import "./styles/Generate.scss"; // Import main styles

const PasswordControls = ({
  rangeValue,
  onSliderChange,
  profession,
  onProfessionChange,
  separatorInput, // Show user's raw input in the field
  onSeparatorChange,
}) => {
  return (
    <>
      {/* Slider */}
      <div className="line">
        {" "}
        {/* Use existing class */}
        <div className="slider-field-container">
          {" "}
          {/* Use existing class */}
          <input
            type="range"
            min={2}
            max={6}
            value={rangeValue}
            onChange={onSliderChange}
            className="slider-field" /* Use existing class */
            aria-label={`Password length: ${rangeValue} words`}
          />
          <div className="slider-value">
            {" "}
            {/* Use existing class */}
            <span>{rangeValue}</span>
          </div>
        </div>
      </div>

      {/* Input Fields */}
      <div className="generate-input">
        {" "}
        {/* Use existing class */}
        <input
          type="text"
          placeholder="Your Profession (e.g., Doctor, coder, Engineer)"
          value={profession}
          onChange={onProfessionChange}
          required
          minLength={2} // Match validation
          maxLength={50} // Match validation
          aria-label="Profession Input"
        />
        <input
          type="text"
          placeholder="Separator (e.g, @, #, !, etc)"
          value={separatorInput} // Controlled by user input state
          onChange={onSeparatorChange}
          maxLength={1} // Allow only one character visually
          aria-label="Password Word Separator Input"
        />
      </div>
    </>
  );
};

PasswordControls.propTypes = {
  rangeValue: PropTypes.number.isRequired,
  onSliderChange: PropTypes.func.isRequired,
  profession: PropTypes.string.isRequired,
  onProfessionChange: PropTypes.func.isRequired,
  separatorInput: PropTypes.string.isRequired,
  onSeparatorChange: PropTypes.func.isRequired,
};

export default React.memo(PasswordControls);
