import React from "react";
import PropTypes from "prop-types";
// import './styles/PasswordOptions.scss'; // Import specific styles if needed
import "./styles/Generate.scss"; // Import main styles

const PasswordOptions = ({
  addNumbers,
  capitalizeWords,
  onCheckboxChange, // Single handler passed from hook
}) => {
  return (
    <div className="add-input">
      {" "}
      {/* Use existing class */}
      <div className="add-input__flex">
        {" "}
        {/* Use existing class */}
        <input
          type="checkbox"
          id="addNumber"
          checked={addNumbers}
          onChange={onCheckboxChange("TOGGLE_ADD_NUMBERS")} // Pass action type
          aria-labelledby="addNumberLabel"
        />
        <label htmlFor="addNumber" id="addNumberLabel">
          Add Numbers
        </label>
      </div>
      <div className="add-input__flex">
        {" "}
        {/* Use existing class */}
        <input
          type="checkbox"
          id="capitalize"
          checked={capitalizeWords}
          onChange={onCheckboxChange("TOGGLE_CAPITALIZE")} // Pass action type
          aria-labelledby="capitalizeLabel"
        />
        <label htmlFor="capitalize" id="capitalizeLabel">
          Capitalize Words
        </label>
      </div>
    </div>
  );
};

PasswordOptions.propTypes = {
  addNumbers: PropTypes.bool.isRequired,
  capitalizeWords: PropTypes.bool.isRequired,
  onCheckboxChange: PropTypes.func.isRequired,
};

export default React.memo(PasswordOptions);
