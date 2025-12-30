// src/components/MapIcon.jsx
import React from "react";

const MapIcon = ({ className = "map-icon" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
  >
    <path
      d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7z"
      fill="#ff69b4"
      stroke="none"
    />
    <circle cx="12" cy="9" r="2.2" fill="#fff" />
  </svg>
);

export default MapIcon;
