// components/FeedbackSection.jsx
import PropTypes from "prop-types";
import React, { useCallback } from "react";
import FeedbackModal from "../FeedbackModal/FeedBackModal";
import "./_feedbackSection.scss";

const FeedbackSection = ({ isModalOpen, setIsModalOpen }) => {
  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, [setIsModalOpen]);

  return (
    <div className="feedback-section desc">
      <h2>I have some feedback/an enquiry</h2>
      <p>
        We value your feedback! Please share your thoughts, suggestions, or
        concerns{" "}
        <span>
          <a href="#">with us</a>
        </span>
        . Your input helps us improve our services. Thank you for helping us
        grow our password generator tool.
      </p>
      <button className="feedback_btn " onClick={openModal}>
        Give Feedback
      </button>
      <FeedbackModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

FeedbackSection.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default React.memo(FeedbackSection);
