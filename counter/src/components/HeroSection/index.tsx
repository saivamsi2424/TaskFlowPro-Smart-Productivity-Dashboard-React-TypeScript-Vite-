import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.body.style.backgroundColor = "#111827";
      document.body.style.color = "white";
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    if (newMode) {
      document.body.style.backgroundColor = "#111827";
      document.body.style.color = "white";
      localStorage.setItem("theme", "dark");
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
      localStorage.setItem("theme", "light");
    }
  };

  const isDark = document.body.style.backgroundColor === "rgb(17, 24, 39)";

  return (
    <div
      style={{
        width: "100%",
        borderRadius: "24px",
        padding: "40px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "40px",
        flexWrap: "wrap",
        background: isDark
          ? "rgba(255, 255, 255, 0.05)"
          : "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(12px)",
        boxShadow: isDark
          ? "0 0 25px rgba(255,255,255,0.05)"
          : "0 4px 14px rgba(0,0,0,0.08)",
        transition: "0.3s",
        textAlign: "center",
      }}
    >

      {/* FIXED: Dark Mode Toggle moved inside normal flow */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "10px",
        }}
      >
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
            fontSize: "20px",
          }}
        >
          <span>{darkMode ? "🌙" : "🌞"}</span>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={toggleDarkMode}
            style={{ width: "20px", height: "20px", cursor: "pointer" }}
          />
        </label>
      </div>

      {/* LEFT SECTION */}
      <motion.div
        style={{
          flex: "1",
          minWidth: "280px",
          maxWidth: "500px",
        }}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          style={{
            fontSize: "38px",
            fontWeight: 800,
            marginBottom: "15px",
          }}
        >
          Welcome {name ? name : "to TaskFlowPro"} 👋
        </h1>

        <p
          style={{
            fontSize: "18px",
            marginBottom: "25px",
            opacity: 0.8,
          }}
        >
          Organize your day, track tasks, and stay productive.
        </p>

        <input
          type="text"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            width: "250px",
            fontSize: "16px",
            outline: "none",
            background: isDark ? "rgba(255,255,255,0.1)" : "white",
            color: isDark ? "white" : "black",
          }}
        />
      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.img
        src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
        alt="Dashboard Illustration"
        style={{
          width: "320px",
          maxWidth: "90%",
          borderRadius: "20px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        }}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      />
    </div>
  );
};

export default HeroSection;
