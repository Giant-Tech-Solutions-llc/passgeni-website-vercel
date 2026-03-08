import React from "react";
import "./_waveLoaderInput.scss";

const WaveLoaderInput = () => {
  return (
    <div className="wave-loader-input">
      {[...Array(3)].map((_, i) => (
        <span key={i}></span>
      ))}
    </div>
  );
};

export default WaveLoaderInput;
