import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Media from "./Media";

const roles = ["Professional Coder.", "Full Stack Developer.", "UI Designer."];

// Scramble function for text animation
function scrambleText(target, frame) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let output = "";
  for (let i = 0; i < target.length; i++) {
    if (i < frame) {
      output += target[i];
    } else {
      output += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return output;
}

const LeftBanner = () => {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(roles[0]);

  useEffect(() => {
    let frame = 0;
    const target = roles[index];
    const interval = setInterval(() => {
      frame++;
      setDisplay(scrambleText(target, frame));
      if (frame >= target.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <div className="w-full lgl:w-1/2 flex flex-col gap-20">
      <div className="flex flex-col gap-5">
        <h4 className="text-lg font-normal">WELCOME TO MY WORLD</h4>
        <h1 className="text-6xl font-bold text-white">
          Hi, I'm{" "}
          <span className="text-designColor capitalize">Hasan Iqram</span>
        </h1>
        <h2 className="text-4xl font-bold text-white">
          a <motion.span className="inline-block">{display}</motion.span>
        </h2>
        <p className="text-base font-bodyFont leading-6 tracking-wide">
          I integrate animation thoughtfully, adding depth and clarity,
          guiding users through interactions, emphasizing purpose over purely
          decorative motion.
        </p>
      </div>

      {/* Media component */}
      <Media />
    </div>
  );
};

export default LeftBanner;
