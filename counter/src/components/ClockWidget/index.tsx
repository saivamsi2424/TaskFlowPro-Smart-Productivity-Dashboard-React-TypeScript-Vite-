import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ClockWidget = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = time.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const isDark = document.body.style.backgroundColor === "rgb(17, 24, 39)";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        width: "100%",
        maxWidth: "450px",
        padding: "25px",

        /* CENTER FIX */
        margin: "0 auto",
        textAlign: "center",

        /* RESPONSIVE CARD LOOK */
        borderRadius: "20px",
        backdropFilter: "blur(14px)",
        background: isDark
          ? "rgba(255, 255, 255, 0.05)"
          : "rgba(255, 255, 255, 0.65)",
        boxShadow: isDark
          ? "0 0 25px rgba(0, 0, 0, 0.6)"
          : "0 4px 14px rgba(0, 0, 0, 0.1)",
        border: "1px solid rgba(255,255,255,0.2)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Clock Title */}
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          fontSize: "24px",
          fontWeight: 700,
          marginBottom: "12px",
          letterSpacing: "1px",
        }}
      >
        ⏰ Live Digital Clock
      </motion.h2>

      {/* Time */}
      <motion.p
        key={formattedTime}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{
          fontSize: "42px",
          fontWeight: "800",
          margin: "8px 0",
          color: isDark ? "#60a5fa" : "#1d4ed8",
          letterSpacing: "2px",
        }}
      >
        {formattedTime}
      </motion.p>

      {/* Date */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        style={{
          fontSize: "18px",
          opacity: 0.9,
          marginTop: "5px",
        }}
      >
        📅 {formattedDate}
      </motion.p>
    </motion.div>
  );
};

export default ClockWidget;
