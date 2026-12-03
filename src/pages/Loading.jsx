// Loading.js
import React from "react";

function Loading() {
  return (
    <div className="loading-overlay">
      <div className="loading-popup">
        <span
          className="spinner-border spinner-border-sm"
          role="status"
          aria-hidden="true"
        ></span>
        <span>Please wait, downloading report..</span>
      </div>
    </div>
  );
}

export default Loading;
