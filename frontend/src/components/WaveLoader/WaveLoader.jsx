import React from "react";
import "./_waveLoader.scss"; // Ensure this file is correctly imported

const WaveLoader = () => {
  return (
    <div className="loader-container">
      <div className="wave">
        {[...Array(5)].map((_, i) => (
          <span key={i}></span>
        ))}
      </div>
    </div>
  );
};

export default WaveLoader;
