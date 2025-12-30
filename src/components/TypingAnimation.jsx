import React, { useEffect, useState } from "react";
import "../styles/TypingAnimation.css";

const TypingAnimation = ({ text, speed = 150 }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return <h1 className="typing">{displayedText}</h1>;
};

export default TypingAnimation;
