import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTools } from "react-icons/fa";
import { ToastContainer } from "react-toastify";
import { showToast } from "../../utils/toastConfig";

import "./_blogList.scss";

const BlogList = () => {
  const handleComingSoonClick = () => {
    showToast(" Exciting content coming your way soon! Stay tuned!", "info");
  };

  return (
    <motion.div
      className="blog-list"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="under-construction">
        <motion.div
          className="construction-content"
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, -5, 5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FaTools className="construction-icon" />
          </motion.div>

          <h2>Blog Coming Soon!</h2>
          <p>
            We're crafting amazing content about password security,
            cybersecurity tips, and the latest tech trends. Our team is working
            hard to bring you valuable insights that will help keep you safe
            online.
          </p>

          <div className="action-buttons">
            <Link to="/" className="back-home">
              Back to Home
            </Link>
            <button className="notify-me" onClick={handleComingSoonClick}>
              Stay Updated
            </button>
          </div>
        </motion.div>
      </div>
      <ToastContainer
        toastStyle={{ backgroundColor: "#002B2B", color: "#A9D9D0" }}
      />
    </motion.div>
  );
};

export default BlogList;
