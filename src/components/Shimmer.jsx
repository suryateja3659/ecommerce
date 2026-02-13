import React from "react";
import "./Shimmer.css";

const Shimmer = () => {
  return (
    <div className="shimmer-wrapper">
      {Array(6).fill("").map((_, index) => (
        <div className="shimmer-card" key={index}>
          <div className="shimmer-image"></div>
          <div className="shimmer-title"></div>
          <div className="shimmer-text"></div>
          <div className="shimmer-text small"></div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;
