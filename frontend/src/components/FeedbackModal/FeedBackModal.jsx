import React, { useState } from "react";
import { HiX } from "react-icons/hi";
import { FaStar, FaUser, FaEnvelope, FaPhone } from "react-icons/fa";
import Swal from "sweetalert2";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./style.scss";

const FeedBackModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message || !rating) {
      toast.error("Please fill out all required fields.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, stars: rating, message }),
      });
      if (response.ok) {
        Swal.fire("Thank You!", "Feedback submitted successfully!", "success");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setRating(0);
        onClose();
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || "Failed to submit feedback.");
      }
    } catch (error) {
      toast.error("Failed to submit feedback.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="outerDiv" onClick={onClose}>
      <div className="mainModal" onClick={(e) => e.stopPropagation()}>
        <div className="crossIcon" onClick={onClose}>
          <HiX />
        </div>
        <form
          className="mainForm"
          onSubmit={handleSubmit}
          style={{ textAlign: "left" }}
        >
          <h2>Feedback Form</h2>
          <div className="inputDiv">
            <label>Name:</label>
            <input
              type="text"
              placeholder="John Carter"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <FaUser className="icon" />
          </div>
          <div className="inputDiv">
            <label>Email:</label>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <FaEnvelope className="icon" />
          </div>
          <div className="inputDiv">
            <label>Phone Number:</label>
            <input
              type="text"
              placeholder="(123) 456-7890"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <FaPhone className="icon" />
          </div>
          <p style={{ fontSize: "16px", textAlign: "left" }}>
            Your Service Rating:
          </p>
          <div className="starRating">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                className={star <= rating ? "selected" : "unselected"}
                onClick={() => setRating(star)}
              />
            ))}
          </div>
          <div className="inputDiv">
            <label style={{ textAlign: "left" }}>Additional Feedback:</label>
            <textarea
              rows={"5"}
              placeholder="If you have any additional feedback, please type it in here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>
          <div className="checkboxDiv">
            <input type="checkbox" required />
            <span>I have read and accept the Privacy Policy.</span>
          </div>
          {loading ? (
            <div className="loader"></div>
          ) : (
            <button type="submit" id="button">
              Submit Feedback
            </button>
          )}
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default FeedBackModal;
