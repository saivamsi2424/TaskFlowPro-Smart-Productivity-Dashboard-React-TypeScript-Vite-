import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const GreetUser = () => {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hours = new Date().getHours();

    if (hours >= 5 && hours < 12) {
      setGreeting("Good Morning");
    } else if (hours >= 12 && hours < 17) {
      setGreeting("Good Afternoon");
    } else {
      setGreeting("Good Evening");
    }
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      {/* Animated Greeting */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          fontSize: "28px",
          fontWeight: "700",
          marginBottom: "20px",
        }}
      >
        {greeting}
        {name ? `, ${name}!` : "!"}
      </motion.h2>

      {/* Input Field */}
      <motion.input
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        type="text"
        placeholder="Enter your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #999",
          width: "220px",
          fontSize: "16px",
        }}
      />
    </div>
  );
};

export default GreetUser;
