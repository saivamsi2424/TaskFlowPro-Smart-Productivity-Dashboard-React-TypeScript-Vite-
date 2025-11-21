import { motion } from "framer-motion";
import React from "react";

interface ProgressTrackerProps {
  total: number;
  completed: number;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ total, completed }) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const strokeDashArray = 283; // circle circumference
  const strokeDashOffset = strokeDashArray - (strokeDashArray * percentage) / 100;

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <div style={{ width: "180px", margin: "0 auto" }}>
        <svg width="180" height="180">
          {/* Background Circle */}
          <circle
            cx="90"
            cy="90"
            r="45"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="10"
          />

          {/* Animated Circle */}
          <motion.circle
            cx="90"
            cy="90"
            r="45"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={strokeDashArray}
            strokeDashoffset={strokeDashOffset}
            initial={{ strokeDashoffset: strokeDashArray }}
            animate={{ strokeDashoffset: strokeDashOffset }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </svg>

        {/* Percentage Text */}
        <div style={{ marginTop: "-110px", fontSize: "28px", fontWeight: "700" }}>
          {percentage}%
        </div>
      </div>

      <p style={{ marginTop: "120px", fontSize: "18px" }}>
        Completed <strong>{completed}</strong> of <strong>{total}</strong> tasks
      </p>
    </div>
  );
};

export default ProgressTracker;
